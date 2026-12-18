import { Fragment } from "react";

/** Har letter ko wave animation deta hai */
export default function Wave({ text, start = 0 }: { text: string; start?: number }) {
  let i = start;
  return (
    <>
      {text.split(" ").map((word, w) => (
        <Fragment key={w}>
          {w > 0 && " "}
          <span className="w" aria-hidden="true">
            {[...word].map((ch, c) => (
              <span className="l" key={c} style={{ animationDelay: `${(i++ % 24) * 0.08}s` }}>{ch}</span>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  );
}
