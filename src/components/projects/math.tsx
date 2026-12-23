import katex from "katex";

type MathProps = {
  tex: string;
  display?: boolean;
};

export function Math({ tex, display = false }: MathProps) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    strict: false,
  });

  if (display) {
    return (
      <div
        className="my-5 overflow-x-auto py-1 text-center text-[15px] text-ink"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
