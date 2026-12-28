import { useLanguage, LanguageSwitch } from "../Language";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown, ChevronRight, Files, FolderOpen, Search, SquareTerminal,
  Mail, PanelsTopLeft, PanelLeft, GitBranch, X, FileDown, Menu, MapPin
} from "lucide-react";
import AboutMe from "./About-me/About_me";
import ExperienceEducation from "./Page1/ExperienceEducation";
import HomePage from "./HomePage";
import NewPage1 from "./Page1/NewPage1";
import ContactMe from "./ContactMe/ContactMe";
import Terminal from "./Terminal";
import { files, findFile } from "./workspace";

import "./portfolio.css";
import "./ide.css";

function FileName({ file }) {
  return <><file.icon size={16} color={file.colour} />{file.name}</>;
}

function QuickOpen({ close, open }) {
  const { t } = useLanguage();
  const ref = useRef(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const matches = files.filter(file =>
    [file.id, file.name, file.project?.title].join(" ").replaceAll("-", " ")
      .toLowerCase().includes(query.toLowerCase().replaceAll("-", " ").trim())
  );

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    ref.current.querySelector(".highlight")?.scrollIntoView({ block: "nearest" });
  }, [index]);

  return (
    <dialog className="quick" ref={ref} aria-label={t("Quick open", "Abrir")} onCancel={close}
      onClick={event => { if (event.target === ref.current) close(); }}>
      <div>
        <input aria-label={t("Search files", "Pesquisar ficheiros")} placeholder={t("Search files and projects…", "Pesquisar ficheiros e projetos…")} autoFocus
          onChange={event => { setQuery(event.target.value); setIndex(0); }}
          onKeyDown={event => {
            if (event.key === "Enter" && matches[index]) open(matches[index].id);
            if (["ArrowDown", "ArrowUp"].includes(event.key) && matches.length) {
              event.preventDefault();
              setIndex((index + (event.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
            }
          }}/>
        <div className="results">
          {!matches.length && <p>{t("No matching files", "Sem resultados")}</p>}
          {matches.map((file, i) => <button key={file.id} className={index === i ? "highlight" : ""}
            onClick={() => open(file.id)}><FileName file={file} /></button>)}
        </div>
        <button onClick={close}>{t("Close", "Fechar")}</button>
      </div>
    </dialog>
  );
}

const compact = () => window.matchMedia("(max-width: 960px)").matches;

export default function Home() {
  const { t, cv, cvName, letter, letterName } = useLanguage();
  const navigate = useNavigate();
  const active = findFile(useLocation().hash.slice(1)) || files[0];
  const [tabs, setTabs] = useState(["home", "projects", "about"]);
  const [sidebar, setSidebar] = useState(() => !compact());
  const [terminal, setTerminal] = useState(() => !compact() && window.innerHeight >= 730);
  const [search, setSearch] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const gridScroll = useRef(0);
  const editor = useRef(null);
  const tabBar = useRef(null);

  function open(id) {
    setSearch(false);
    if (compact()) setSidebar(false);
    navigate("#" + id);
  }

  function closeTab(id) {
    const remaining = tabs.filter(tab => tab !== id);
    if (id === active.id) open(remaining[Math.max(0, tabs.indexOf(id) - 1)] || "home");
    setTabs(remaining.length ? remaining : ["home"]);
  }

  useEffect(() => {
    setTabs(previous => previous.includes(active.id) ? previous : [...previous, active.id]);
    editor.current.scrollTop = active.id === "projects" ? gridScroll.current : 0;
  }, [active]);

  useEffect(() => {
    tabBar.current.querySelector(".current")?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }, [active, tabs]);

  useEffect(() => {
    function shortcuts(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearch(previous => !previous);
      } else if (event.ctrlKey && event.key === "`") {
        event.preventDefault();
        setTerminal(previous => !previous);
      } else if (event.key === "Escape" && compact()) setSidebar(false);
    }
    const media = window.matchMedia("(max-width: 960px)");
    const resize = () => {
      setSidebar(!media.matches);
      if (media.matches) setTerminal(false);
    };
    media.addEventListener("change", resize);
    window.addEventListener("keydown", shortcuts);
    return () => {
      media.removeEventListener("change", resize);
      window.removeEventListener("keydown", shortcuts);
    };
  }, []);

  const treeFile = file => (
    <button key={file.id} className={active === file ? "current" : ""} onClick={() => open(file.id)}>
      <FileName file={file} />
    </button>
  );

  return (
    <main className="portfolio ide">
      <header className="ide-top">
        <button aria-label={t("Welcome", "Início")} className="logo" onClick={() => open("home")}>TD<span>.</span></button>
        <button className="explorer-toggle" aria-label={t("Toggle explorer", "Alternar explorador")} aria-expanded={sidebar} onClick={() => setSidebar(!sidebar)}>
          <PanelLeft size={18}/><Menu size={19}/>
        </button>
        <button className="search-trigger" aria-label={t("Quick open", "Abrir ficheiro")} onClick={() => setSearch(true)}><Search size={15}/>{t("Quick open", "Abrir")} <kbd>Ctrl K</kbd></button>
        <a className="reach" href="/"><span>← </span>{t("Portfolio", "Portefólio")}</a>
        <LanguageSwitch/>
      </header>
      <div className="work-area">
        <div className="rail">
          <button title={t("Explorer", "Explorador")} aria-pressed={sidebar} onClick={() => setSidebar(!sidebar)}><Files /></button>
          <button title={t("Search files", "Pesquisar ficheiros")} onClick={() => setSearch(true)}><Search /></button>
          <button title={t("Projects", "Projetos")} onClick={() => open("projects")}><PanelsTopLeft /></button>
          <button title="Terminal" onClick={() => setTerminal(!terminal)}><SquareTerminal /></button>
          <button title={t("Contact", "Contacto")} onClick={() => open("contact")}><Mail /></button>
        </div>
        {sidebar && <button className="shade" aria-label={t("Dismiss explorer", "Fechar explorador")} onClick={() => setSidebar(false)} />}
        <aside className="tree" hidden={!sidebar}>
          <div className="tree-title">{t("Explorer", "Explorador")}</div>
          <div className="root-name"><ChevronDown size={15}/>THIAGO-PORTFOLIO</div>
          {files.slice(0, 4).map(treeFile)}
          <button className="folder" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? <ChevronDown size={15}/> : <ChevronRight size={15}/>}<FolderOpen size={16}/>projects
            <small>{files.length - 5}</small>
          </button>
          {expanded && <div className="nested">{files.slice(4).map(treeFile)}</div>}
          <a id="resume" href={cv} download={cvName}><FileDown size={16}/>{t("resume.pdf", "cv.pdf")}</a>
          <a id="letter" href={letter} download={letterName}><FileDown size={16}/>{t("cover-letter.pdf", "carta.pdf")}</a>
        </aside>
        <div className="workbench">
          <div className="tab-strip" ref={tabBar}>
            {tabs.map(id => <div key={id} className={id === active.id ? "current" : ""}>
              <button onClick={() => open(id)}><FileName file={findFile(id)} /></button>
              <button aria-label={t("Close ", "Fechar ") + id} onClick={() => closeTab(id)}><X size={14}/></button>
            </div>)}
          </div>
          <div className="pathbar">
            <button onClick={() => open("home")}>portfolio</button><ChevronRight size={13}/>
            {active.project && <><button onClick={() => open("projects")}>projects</button><ChevronRight size={13}/></>}
            <FileName file={active}/>
          </div>
          <div className="editor" ref={editor} onScroll={event => {
            if (active.id === "projects") gridScroll.current = event.currentTarget.scrollTop;
          }}>
            {active.id === "home" && <HomePage />}
            {active.id === "about" && <AboutMe />}
            {active.id === "experience" && <ExperienceEducation />}
            {active.id === "contact" && <ContactMe />}
            {(active.id === "projects" || active.project) &&
              <NewPage1 activeFilter={activeFilter} setActiveFilter={setActiveFilter} key={active.id} project={active.project} onOpen={project =>
                open(project ? files.find(file => file.project === project).id : "projects")} />}
          </div>
          <Terminal visible={terminal} open={open} onClose={() => setTerminal(false)} />
        </div>
      </div>
      <div className="statusbar">
        <span><GitBranch size={14}/>main</span>
        <button aria-expanded={terminal} onClick={() => {
          setTerminal(!terminal);
          if (!terminal) requestAnimationFrame(() => document.getElementById("command")?.focus());
        }}><SquareTerminal size={15}/>Terminal</button>
        <span><MapPin size={13}/>{t("Lisbon, PT", "Lisboa, PT")}</span>
        <span>UTF-8</span>
        <span>{active.name.split(".").pop().toUpperCase()}</span>
      </div>
      {search && <QuickOpen close={() => setSearch(false)} open={open} />}
    </main>
  );
}
