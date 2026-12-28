import { useLanguage } from "../Language";
import { ArrowRight } from "lucide-react";
import Knot from "./Knot";

import react from "../assets/images/icon/programs icon/react.png";
import java from "../assets/images/icon/programs icon/java.png";
import spring from "../assets/images/icon/programs icon/spring-icon.png";
import ts from "../assets/images/icon/programs icon/ts.png";
import mysql from "../assets/images/icon/programs icon/mysql.png";
import git from "../assets/images/icon/programs icon/git.png";

export const stack = { React: react, TypeScript: ts, Java: java, "Spring Boot": spring, MySQL: mysql, Git: git };

export default function HomePage() {
  const { t, cv, cvName, letter, letterName } = useLanguage();


  return (
    <div className="intro">
      <div className="hero">
        <div className="identity">
          <div className="availability"><i /> {t("Open to opportunities", "Disponível para novos desafios")}</div>
          <h1>Thiago<br /><span>Dambroski</span></h1>
          <p>{t("Full-stack developer", "Programador full-stack")} <span>{t("based in Lisbon, Portugal.", "em Lisboa, Portugal.")}</span></p>
          <div className="actions">
            <a href="#projects">{t("View projects", "Ver projetos")} <ArrowRight size={17} /></a>
            <a href={cv} download={cvName}>{t("Download CV", "Descarregar CV")}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
              </svg>
            </a>
          </div>
          <div className="letter-link"><a href={letter} download={letterName}>{t("Cover letter", "Carta de apresentação")} <small>PDF</small></a></div>
        </div>
        <Knot />
      </div>
      <div className="stack">
        {Object.entries(stack).map(([name, icon]) => (
          <span key={name}><img src={icon} alt="" />{name}</span>
        ))}
      </div>
    </div>
  );
}
