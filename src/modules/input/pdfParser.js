'use client';

import '@/lib/pdf/config';
import { pdfjs } from 'react-pdf';

const MAX_PDF_BYTES = 18 * 1024 * 1024;
const MAX_PAGES = 80;
const WEAK_TEXT_THRESHOLD = 60;

function assertPdfSize(file) {
  if (file.size > MAX_PDF_BYTES) {
    throw new Error('PDF is too large for browser extraction. Use a smaller file or split the assignment into parts.');
  }
}

function getTextItemPosition(item) {
  const transform = item.transform || [];
  return {
    x: Number(transform[4] || 0),
    y: Number(transform[5] || 0),
    width: Number(item.width || 0),
    height: Number(item.height || 0),
  };
}

function extractPageLines(items) {
  const positioned = items
    .map((item) => ({
      text: String(item.str || "").trim(),
      ...getTextItemPosition(item),
    }))
    .filter((item) => item.text);

  const rows = [];
  positioned.forEach((item) => {
    const row = rows.find((candidate) => Math.abs(candidate.y - item.y) <= 3);
    if (row) {
      row.items.push(item);
      row.y = (row.y + item.y) / 2;
    } else {
      rows.push({ y: item.y, items: [item] });
    }
  });

  return rows
    .sort((a, b) => b.y - a.y)
    .map((row, index) => {
      const itemsInRow = row.items.sort((a, b) => a.x - b.x);
      return {
        text: itemsInRow.map((item) => item.text).join(" ").replace(/\s+/g, " ").trim(),
        x: Math.min(...itemsInRow.map((item) => item.x)),
        y: row.y,
        lineNumber: index + 1,
        bbox: {
          x: Math.min(...itemsInRow.map((item) => item.x)),
          y: row.y,
          width: Math.max(...itemsInRow.map((item) => item.x + item.width)) - Math.min(...itemsInRow.map((item) => item.x)),
          height: Math.max(...itemsInRow.map((item) => item.height)),
        },
      };
    })
    .filter((line) => line.text);
}

export function isWeakPdfText(pages) {
  const totalTextLength = pages.reduce((total, page) => total + page.text.trim().length, 0);
  return pages.length === 0 || totalTextLength < WEAK_TEXT_THRESHOLD;
}

export async function extractPdfPages(file) {
  assertPdfSize(file);

  const data = new Uint8Array(await file.arrayBuffer());
  const loadingTask = pdfjs.getDocument({
    data,
    useWorkerFetch: true,
    isEvalSupported: false,
    disableFontFace: true,
  });

  try {
    const pdf = await loadingTask.promise;
    const totalPages = Math.min(pdf.numPages, MAX_PAGES);
    const pages = [];

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const textContent = await page.getTextContent();
      const lines = extractPageLines(textContent.items);
      pages.push({
        page: pageNumber,
        lines,
        text: lines.map((line) => line.text).join("\n"),
      });
      page.cleanup();
    }

    await pdf.destroy();
    return pages;
  } catch (error) {
    loadingTask.destroy();
    throw error;
  }
}
