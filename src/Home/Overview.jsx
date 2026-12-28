import { roleText, projectText } from "../translation";
import { useLanguage, LanguageSwitch } from "../Language";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, Mail, SquareTerminal, X } from "lucide-react";
import { contacts } from "./ContactMe/ContactMe";
import { data } from "./Page1/ExperienceEducation";
import { stack } from "./HomePage";
import NewPage1 from "./Page1/NewPage1";
import Knot from "./Knot";
import photo from "../assets/images/thiago.jpg";

import "./overview.css";

const work = data.filter(item => item.type === "job" && item.place !== "Own Product");
const education = data.filter(item => item.type === "education");
const email = contacts.find(item => item.label === "email");

function ProjectDialog({ project, close }) {
  const { t, pt } = useLanguage();
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className="work-dialog" aria-label={projectText(project, pt).title} onCancel={close}
      onClick={event => { if (event.target === ref.current) close(); }}>
      <div>
        <button className="dismiss" aria-label={t("Close project", "Fechar projeto")} onClick={close}><X size={20}/></button>
        <NewPage1 project={project} onOpen={close}/>
      </div>
    </dialog>
  );
}

function ProjectList() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [selection, select] = useState(null);
  return (
    <div className="work-list">
      <NewPage1 activeFilter={filter} setActiveFilter={setFilter} onOpen={select}
        limit={filter === "all" && !expanded ? 3 : undefined}/>
      {filter === "all" && !expanded &&
        <button className="more-work" onClick={() => setExpanded(true)}>{t("Show all projects", "Ver todos os projetos")} <ArrowDown size={17}/></button>}
      {selection && <ProjectDialog project={selection} close={() => select(null)}/>}
    </div>
  );
}

function Career() {
  const { t, pt } = useLanguage();
  return (
    <section className="career" id="experience">
      <div>
        <h2>{t("Experience", "Experiência")}</h2>
        {work.map(item => roleText(item, pt)).map(item => (
          <article key={item.place}>
            <div className="position"><h3>{item.place}</h3><span>{item.date}</span></div>
            <strong>{item.title}</strong>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
      <aside>
        <h2>{t("Education", "Formação")}</h2>
        {education.map(item => roleText(item, pt)).map(item => (
          <article key={item.place}>
            <h3>{item.place}</h3>
            <p>{item.title}</p>
            <span>{item.place === "Universidade Lusófona" ? t("Expected graduation in 2028", "Conclusão prevista em 2028") : item.date}</span>
          </article>
        ))}
        <h2>{t("Skills", "Competências")}</h2>
        <p><strong>Front end</strong><br/>React, TypeScript, JavaScript, HTML, CSS, SCSS</p>
        <p><strong>Back end</strong><br/>Java, Spring Boot, REST, JPA, MySQL, JUnit 5</p>
        <p><strong>{t("Tools & integrations", "Ferramentas e integrações")}</strong><br/>Git, GitHub, Shopify, GraphQL</p>
      </aside>
    </section>
  );
}

export default function Overview() {
  const { t, pt, cv, cvName, letter, letterName } = useLanguage();
  const [tone, setTone] = useState(0);
  return (
    <main className="portfolio overview" id="top">
      <header className="profile-bar">
        <a className="signature" href="#top"><img src={photo} alt=""/>Thiago Dambroski</a>
        <div className="profile-links">
          <a href="#experience">{t("Experience", "Experiência")}</a>
          <a href="#projects">{t("Projects", "Projetos")}</a>
          <a href="#contact">{t("Contact", "Contacto")}</a>
        </div>
        <LanguageSwitch/>
        <a className="dev-mode" aria-label={t("Developer mode", "Modo programador")} href="/ide"><SquareTerminal size={17}/>{t("Developer mode", "Modo programador")}</a>
      </header>
      <div className="headline">
        <div className="pitch">
          <div className="availability"><i/>{t("Open to work · Lisbon, Portugal", "Disponível · Lisboa, Portugal")}</div>
          <h1>{t("Full-stack", "Programador")}<br/><span>{t("Developer.", "Full-stack.")}</span></h1>
          <p>{t("I’m Thiago, a Computer Engineering student and freelance developer. I maintain three apps for Lips Lab and I’m building a video rental platform for a Lisbon theatre.", "Sou o Thiago, estudante de Engenharia Informática e programador freelance. Mantenho três aplicações para a Lips Lab e estou a desenvolver uma plataforma de aluguer de espetáculos gravados para um teatro de Lisboa.")}</p>
          <div className="profile-actions">
            <a href={cv} download={cvName}>{t("Download CV", "Descarregar CV")} <Download size={18}/></a>
            <a href={email.href}>{t("Email me", "Enviar e-mail")} <Mail size={18}/></a>
          </div>
          <div className="letter-link">
            <a href={letter} download={letterName}><Download size={15}/>{t("Cover letter", "Carta de apresentação")} <small>PDF</small></a>
          </div>
        </div>
        <div className="artwork" data-tone={tone}>
          <Knot/>
          <div className="tones" aria-label={t("Animation colour", "Cor da animação")} role="group">
            {(pt ? ["Violeta", "Coral", "Menta"] : ["Violet", "Coral", "Mint"]).map((name, i) =>
              <button key={name} aria-label={name} aria-pressed={tone === i} onClick={() => setTone(i)}/>)}
          </div>
        </div>
      </div>
      <div className="stack">
        {Object.entries(stack).map(([name, icon]) => <span key={name}><img src={icon} alt=""/>{name}</span>)}
      </div>
      <Career/>
      <ProjectList/>
      <footer id="contact">
        <h2>{t("Get in touch", "Contactos")}</h2>
        <a href={email.href}>{email.value} <ArrowUpRight/></a>
        <div>{contacts.slice(1).map(item =>
          <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label} <ArrowUpRight size={15}/></a>)}</div>
        <a href="#top">{t("Back to top ↑", "Voltar ao início ↑")}</a>
      </footer>
    </main>
  );
}
