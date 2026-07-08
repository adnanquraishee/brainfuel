import BlockFrame from "./BlockFrame";

export default function FlashcardBlock({ block }) {
  return (
    <BlockFrame>
      <p className="font-black text-white">{block.front}</p>
      <p className="mt-2 text-zinc-300">{block.back}</p>
    </BlockFrame>
  );
}
