export default function TableBlock({ block }) {
  return (
    <div className="overflow-x-auto border border-white/10 bg-black/35">
      {block.title ? <div className="border-b border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF00]">{block.title}</div> : null}
      <table className="min-w-full text-left text-sm text-zinc-200">
        <thead className="bg-white/[0.06] text-zinc-100">
          <tr>
            {(block.columns || []).map((column, index) => (
              <th key={`${column}-${index}`} className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em]">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(block.rows || []).map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-white/10">
              {row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-3 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
