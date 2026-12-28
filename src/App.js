import { projectText } from "./translation";
import { useLanguage, LanguageSwitch } from "./Language";
import { Helmet } from "react-helmet";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { projectData } from "./ProjectData";
import ContactMe from "./Home/ContactMe/ContactMe";
import Home from "./Home/Home";
import Overview from "./Home/Overview";
import ProjectsShowCase from "./ProjectShowCase/ProjectsShowCase";
import Projects from "./Projects/Projects";
import "./language.css";

function App() {
  const { t, pt } = useLanguage();
  const { pathname } = useLocation();
  return (
    <>
      <Helmet>
        <title>Thiago Dambroski | {t("Full-Stack Developer", "Programador Full-Stack")}</title>
        <meta
          name="description"
          content={t("Portfolio of Thiago Dambroski, a full-stack developer building responsive web applications, React interfaces, and Java Spring Boot back ends.", "Portefólio de Thiago Dambroski, programador full-stack em Lisboa com experiência em React, TypeScript, Java e Spring Boot.")}
        />
        <meta name="author" content="Thiago Dambroski" />
        <meta property="og:title" content={t("Thiago Dambroski | Full-Stack Developer", "Thiago Dambroski | Programador Full-Stack")} />
        <meta
          property="og:description"
          content={t("Explore full-stack, front-end, and back-end projects by Thiago Dambroski.", "Conheça os projetos de desenvolvimento web de Thiago Dambroski.")}
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
      </Helmet>

      {pathname !== "/" && pathname !== "/ide" && <div className="legacy-switch"><LanguageSwitch/></div>}
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/ide" element={<Home />} />
        <Route
          path="/showCase"
          element={<ProjectsShowCase projects={projectData.map(project => projectText(project, pt))} />}
        />
        {projectData.map((project) => (
          <Route
            key={project.id}
            path={project.navLink}
            element={<Projects projectData={projectText(project, pt)} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {pathname !== "/" && pathname !== "/ide" && <ContactMe />}
    </>
  );
}

export default App;
