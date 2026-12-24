import { Fragment } from "react";

/**
 * Renders a shell command so that, when it has to wrap on a narrow screen, it
 * breaks between arguments and never in the middle of one (after the `--` of a
 * flag, or at a `/` in a path). A single argument wider than the line still
 * breaks rather than overflowing. The text content is the command unchanged.
 */
export function CommandText({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, lineIndex) => {
        const indent = line.match(/^\s*/)?.[0] ?? "";
        const words = line.slice(indent.length).split(" ");
        return (
          <Fragment key={lineIndex}>
            {lineIndex > 0 && "\n"}
            {indent}
            {words.map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                {wordIndex > 0 && " "}
                <span className="inline-block max-w-full indent-0 [overflow-wrap:anywhere]">
                  {word}
                </span>
              </Fragment>
            ))}
          </Fragment>
        );
      })}
    </>
  );
}
