import { useLanguage } from "../Language";
import { useState, useRef, useEffect } from "react";
import { X, Terminal as Prompt } from "lucide-react";
import { files, findFile } from "./workspace";

export default function Terminal({ open, onClose, visible }) {
  const { t, cvName, letterName } = useLanguage();
  const [lines, setLines] = useState([]);
  const [index, setIndex] = useState(0);
  const input = useRef(null);

  useEffect(() => {
    if (lines.length && visible) input.current.scrollIntoView({ block: "nearest" });
  }, [lines, visible]);

  function submit(event) {
    event.preventDefault();
    const command = input.current.value.trim();
    input.current.value = "";
    if (!command) return;
    const value = command.toLowerCase().replace(/^open\s+/, "").replace(/\.\//, "");
    const file = findFile(value);
    if (value === "clear") {
      setLines([]);
      setIndex(0);
      return;
    }
    let output = t("Unknown command. Type help for available commands.", "Comando desconhecido. Escreva help para ver os comandos.");
    if (file) {
      open(file.id);
      output = t("Opened ", "Ficheiro aberto: ") + file.name;
    } else if (value === "help") {
      output = "ls · open <file> · home · projects · about · experience · contact · cv · letter · clear";
    } else if (value === "ls") {
      output = files.map(item => item.name).join("  ");
    } else if (value === "cv" || value === "letter") {
      document.getElementById(value === "cv" ? "resume" : "letter").click();
      output = t("Downloading ", "A descarregar ") + (value === "cv" ? cvName : letterName);
    }
    setLines([...lines, { command, output }]);
    setIndex(lines.length + 1);
  }

  return (
    <div className="console-pane" hidden={!visible}>
      <div className="console-title"><Prompt size={15}/> Terminal
        <button aria-label={t("Close terminal", "Fechar terminal")} onClick={onClose}><X size={16}/></button>
      </div>
      <div className="console-log" onClick={() => input.current.focus()}>
        <div>{t("Type", "Escreva")} <b>help</b> {t("for commands or", "para ver os comandos ou")} <b>projects</b> {t("to explore my work.", "para explorar os meus projetos.")}</div>
        <div aria-live="polite">
          {lines.map(({ command, output }, i) => <div key={i}><b>❯ {command}</b><div>{output}</div></div>)}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="command">thiago <span>~/portfolio</span> ❯</label>
          <input ref={input} id="command" aria-label={t("Terminal command", "Comando do terminal")} autoComplete="off" spellCheck="false"
            onKeyDown={event => {
              if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
              event.preventDefault();
              const next = Math.max(0, Math.min(lines.length, index + (event.key === "ArrowUp" ? -1 : 1)));
              setIndex(next);
              input.current.value = lines[next]?.command || "";
            }} />
        </form>
      </div>
    </div>
  );
}
