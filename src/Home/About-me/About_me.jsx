import { useLanguage } from "../../Language";
import { useEffect, useState } from "react";
import "./about_me.scss";
import thiago from "../../assets/images/thiago.jpg";

import reactIcon from "../../assets/images/icon/programs icon/react.png";
import javaIcon from "../../assets/images/icon/programs icon/java.png";
import springIcon from "../../assets/images/icon/programs icon/spring-icon.png";
import pythonIcon from "../../assets/images/icon/programs icon/phytonIcon.png";
import htmlIcon from "../../assets/images/icon/programs icon/html.png";
import cssIcon from "../../assets/images/icon/programs icon/css.png";
import jsIcon from "../../assets/images/icon/programs icon/js.png";
import mySqlIcon from "../../assets/images/icon/programs icon/mysql.png";
import gitIcon from "../../assets/images/icon/programs icon/git.png";
import tsIcon from "../../assets/images/icon/programs icon/ts.png";
import cIcon from "../../assets/images/icon/programs icon/C_icon'.png"

function AboutMe() {
  const { t } = useLanguage();
  const [selectedSkill, setSelectedSkill] = useState("react");
  const [abilityPage, setAbilityPage] = useState(0);

  const skills = {
    react: {
      icon: reactIcon,
      abilities: [
        "Hooks",
        "Context API",
        t("Reusable UI", "Componentes reutilizáveis"),
        "React Router",
        t("Protected Routes", "Rotas protegidas"),
        t("Controlled Forms", "Formulários controlados"),
        t("Conditional Rendering", "Renderização condicional"),
        t("State Management", "Gestão de estado"),
        "Component Props",
        t("Modal UI", "Janelas modais")
      ]
    },

    java: {
      icon: javaIcon,
      abilities: [
        "OOP",
        t("Collections", "Coleções"),
        t("File Reading", "Leitura de ficheiros"),
        t("CSV Parsing", "Leitura de CSV"),
        t("Exception Handling", "Exceções"),
        t("Unit Testing", "Testes unitários"),
        "JUnit 5",
        "Streams",
        t("Encapsulation", "Encapsulamento"),
        t("Class Design", "Desenho de classes")
      ]
    },

    spring: {
      icon: springIcon,
      abilities: [
        "REST APIs",
        "Spring Security",
        t("JWT Auth", "Autenticação JWT"),
        t("DTO Validation", "Validação de DTO"),
        t("Controllers", "Controladores"),
        t("Services", "Serviços"),
        t("Repositories", "Repositórios"),
        "JPA",
        "Flyway",
        t("DDD Structure", "Estrutura DDD")
      ]
    },

    html: {
      icon: htmlIcon,
      abilities: [
        t("Semantic HTML", "HTML semântico"),
        t("Forms", "Formulários"),
        t("Links", "Ligações"),
        t("Buttons", "Botões"),
        t("Lists", "Listas"),
        t("Images", "Imagens"),
        t("Sections", "Secções"),
        t("Accessibility Basics", "Acessibilidade"),
        t("Page Structure", "Estrutura da página"),
        t("SEO Basics", "Noções de SEO")
      ]
    },

    css: {
      icon: cssIcon,
      abilities: [
        "Flexbox",
        "Grid",
        "SCSS",
        t("Responsive Design", "Design responsivo"),
        t("Animations", "Animações"),
        t("Hover Effects", "Efeitos ao passar o rato"),
        t("Modals", "Janelas modais"),
        t("Overlays", "Sobreposições"),
        t("Gradients", "Gradientes"),
        t("Layout Fixes", "Ajustes de layout")
      ]
    },

    javaScript: {
      icon: jsIcon,
      abilities: [
        "Async",
        "DOM",
        "Fetch API",
        t("Events", "Eventos"),
        "Arrays",
        t("Objects", "Objetos"),
        t("Modules", "Módulos"),
        t("Form Logic", "Lógica de formulários"),
        t("Filtering", "Filtragem"),
        t("Sorting", "Ordenação")
      ]
    },

    typeScript: {
      icon: tsIcon,
      abilities: [
        t("Types", "Tipos"),
        "Interfaces",
        t("Union Types", "Tipos de união"),
        t("Typed Props", "Props tipadas"),
        t("Typed State", "Estado tipado"),
        t("DTO Types", "Tipos de DTO"),
        t("API Types", "Tipos da API"),
        t("Optional Fields", "Campos opcionais"),
        "Type Guards",
        t("Error Fixing", "Correção de erros")
      ]
    },

    python: {
      icon: pythonIcon,
      abilities: [
        "Scripting",
        t("File Handling", "Ficheiros"),
        t("Automation", "Automatização"),
        t("Data Parsing", "Análise de dados"),
        t("Functions", "Funções"),
        t("Lists", "Listas"),
        t("Dictionaries", "Dicionários"),
        t("Loops", "Ciclos"),
        t("Basic Debugging", "Depuração básica"),
        t("Problem Solving", "Resolução de problemas")
      ]
    },
    c: {
      icon: cIcon,
      abilities: [
        t("Pointers", "Ponteiros"),
        t("Memory Addresses", "Endereços de memória"),
        "Arrays",
        "Strings",
        t("Matrices", "Matrizes"),
        "Structs",
        t("Dynamic Memory", "Memória dinâmica"),
        t("File Handling", "Ficheiros"),
        t("Linked Lists", "Listas ligadas"),
        t("Debugging", "Depuração")
      ]
    },

    mysql: {
      icon: mySqlIcon,
      abilities: [
        t("Queries", "Consultas"),
        t("Tables", "Tabelas"),
        t("Relations", "Relações"),
        t("Primary Keys", "Chaves primárias"),
        t("Foreign Keys", "Chaves estrangeiras"),
        "Joins",
        "CRUD",
        t("Indexes", "Índices"),
        t("Schema Design", "Desenho do esquema"),
        t("Migrations", "Migrações")
      ]
    },

    git: {
      icon: gitIcon,
      abilities: [
        t("Version Control", "Controlo de versões"),
        "Commits",
        "Branches",
        "GitHub",
        "GitHub Pages",
        t("Deployment", "Publicação"),
        t("Merge Fixes", "Resolução de conflitos"),
        t("Repository Setup", "Configuração do repositório"),
        t("Build Deploy", "Compilação e publicação"),
        t("Project History", "Histórico do projeto")
      ]
    }
  };

  const abilitiesPerPage = 7;
  const currentAbilities = skills[selectedSkill].abilities;
  const totalAbilityPages = Math.ceil(currentAbilities.length / abilitiesPerPage);

  const visibleAbilities = currentAbilities.slice(
    abilityPage * abilitiesPerPage,
    abilityPage * abilitiesPerPage + abilitiesPerPage
  );

  useEffect(() => {
    setAbilityPage(0);
  }, [selectedSkill]);

  function handlePreviousAbilityPage() {
    setAbilityPage((currentPage) => Math.max(currentPage - 1, 0));
  }

  function handleNextAbilityPage() {
    setAbilityPage((currentPage) =>
      Math.min(currentPage + 1, totalAbilityPages - 1)
    );
  }

  return (
    <section id="about" className="about-idle">
      <h2 className="section-title">{t("About me", "Sobre mim")}</h2>
      <div className="about-main">
        <div className="about-avatar">
          <img src={thiago} alt="Thiago Dambroski" />
        </div>

        <div className="about-terminal">
          <div className="terminal-header">
            <span>developer.system</span>
            <span>{selectedSkill}</span>
          </div>

          <div className="terminal-code">
            <div>
              <span className="code-keyword">class</span>{" "}
              <span className="code-class">Developer</span>{" "}
              <span className="code-bracket">{"{"}</span>
            </div>

            <div className="code-line">
              <span className="code-property">name</span>{" "}
              <span className="code-operator">=</span>{" "}
              <span className="code-string">"Thiago Dambroski"</span>
            </div>

            <div className="code-line">
              <span className="code-property">role</span>{" "}
              <span className="code-operator">=</span>{" "}
              <span className="code-string">"{t("Full-Stack Developer", "Programador Full-Stack")}"</span>
            </div>

            <div className="code-line">
              <span className="code-property">education</span>{" "}
              <span className="code-operator">=</span>{" "}
              <span className="code-string">"{t("Computer Engineering", "Engenharia Informática")}"</span>
            </div>

            <div className="code-line">
              <span className="code-property">displaySkill</span>{" "}
              <span className="code-operator">=</span>{" "}
              <span className="code-string">"{selectedSkill}"</span>
            </div>

            <div>
              <span className="code-bracket">{"}"}</span>
            </div>

            <div className="code-space">
              <span className="code-method">system</span>
              <span className="code-dot">.</span>
              <span className="code-function">load</span>
              <span className="code-bracket">();</span>
            </div>
          </div>

          <div className="terminal-info">
            <div className="ability-header">
              <h3>{selectedSkill}</h3>

              {totalAbilityPages > 1 && (
                <div className="ability-controls">
                  <button
                    type="button"
                    onClick={handlePreviousAbilityPage}
                    disabled={abilityPage === 0}
                  >
                    {"<"}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextAbilityPage}
                    disabled={abilityPage === totalAbilityPages - 1}
                  >
                    {">"}
                  </button>
                </div>
              )}
            </div>

            <div className="ability-display">
              {visibleAbilities.map((ability, index) => (
                <div className="ability-tag" key={`${selectedSkill}-${ability}-${index}`}>
                  <span className="tag-symbol">&lt;</span>
                  <span className="tag-name">{ability}</span>
                  <span className="tag-symbol"> /&gt;</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="skill-dock">
        {Object.keys(skills).map((key) => (
          <button type="button" key={key} aria-pressed={selectedSkill === key}
            onClick={() => setSelectedSkill(key)}>
            <img src={skills[key].icon} alt={key} className={selectedSkill === key ? "active" : ""} />
          </button>
        ))}
      </div>
    </section>
  );
}

export default AboutMe;