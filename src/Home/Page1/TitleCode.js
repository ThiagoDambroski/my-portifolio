import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";

SyntaxHighlighter.registerLanguage("typescript", typescript);

function TitleCode({ text, lineNumber }) {
  return (
    <SyntaxHighlighter
      language="typescript"
      style={vscDarkPlus}
      wrapLines
      wrapLongLines
      showLineNumbers
      startingLineNumber={lineNumber}
      className="newPage1-syntax-highlighter"
    >
      {text}
    </SyntaxHighlighter>
  );
}

export default TitleCode;
