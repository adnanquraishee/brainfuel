import BlockFrame from "./BlockFrame";
import EducationBlockRenderer from "./EducationBlockRenderer";

export default function ExampleBlock({ block }) {
  return (
    <BlockFrame>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4FF00]">Example // {block.title}</p>
      <div className="mt-3 space-y-3">
        {(block.blocks || []).map((child, index) => <EducationBlockRenderer key={index} block={child} />)}
      </div>
    </BlockFrame>
  );
}
