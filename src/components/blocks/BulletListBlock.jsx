export default function BulletListBlock({ block }) {
  return (
    <ul className="ml-5 list-disc space-y-2 text-zinc-200 marker:text-[#D4FF00]">
      {(block.items || []).map((item, index) => <li key={`${item}-${index}`} className="pl-1 leading-7">{item}</li>)}
    </ul>
  );
}
