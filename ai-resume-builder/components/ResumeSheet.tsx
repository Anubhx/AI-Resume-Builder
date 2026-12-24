import { Fragment } from "react";
import { parseResume, type ResumeLine } from "@/lib/resume";

const LINE_STYLES: Record<ResumeLine["kind"], string> = {
  name: "text-[2.1em] font-bold leading-[1.1]",
  contact: "mt-[0.4em] border-b border-ink pb-[0.8em] text-soft",
  heading: "mt-[1.8em] mb-[0.5em] border-b border-line pb-[0.3em] text-[0.95em] font-bold",
  role: "mt-[0.9em] font-bold",
  bullet: "relative mt-[0.25em] pl-[1.2em] before:absolute before:left-[0.2em] before:content-['-']",
  text: "mt-[0.25em]",
};

function highlight(text: string, marks: string[]) {
  const found = marks.filter((mark) => text.includes(mark));
  if (found.length === 0) return text;

  const pattern = found.map((mark) => mark.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return text.split(new RegExp(`(${pattern})`)).map((part, index) => (
    <Fragment key={index}>
      {found.includes(part) ? <mark className="marked">{part}</mark> : part}
    </Fragment>
  ));
}

export default function ResumeSheet({
  resumeText,
  marks = [],
  className = "",
}: {
  resumeText: string;
  marks?: string[];
  className?: string;
}) {
  return (
    <div className={`@container bg-paper ${className}`}>
      <div className="p-[7%] font-sheet text-[max(0.8125rem,1.75cqi)] leading-[1.45] wrap-anywhere">
        {parseResume(resumeText).map(({ kind, text }, index) => {
          const Tag = kind === "heading" ? "h3" : "p";
          return (
            <Tag key={index} className={LINE_STYLES[kind]}>
              {highlight(text, marks)}
            </Tag>
          );
        })}
      </div>
    </div>
  );
}
