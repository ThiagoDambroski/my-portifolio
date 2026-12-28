import { roleText } from "../../translation";
import { useLanguage } from "../../Language";
import { useState } from "react";
import "./experienceEducation.css";

export const data = [
  {
    type: "job",
    title: "Freelance Full-Stack Developer",
    place: "OTL Cinema Teatral Lisboa",
    date: "Nov 2025 - Present",
    description: "I’m building a video rental platform for recorded theatre performances. I develop the viewing experience in React and the rental services in Java and Spring Boot."
  },
  {
    type: "job",
    title: "Freelance Developer",
    place: "Lips Lab",
    date: "Oct 2025 - Present",
    description: "I maintain a Shopify storefront and two tablet apps. Customers can preview lip colours in real time, and staff can tailor the product selection for each event."
  },
  {
    type: "job",
    title: "Back-End Developer Intern",
    place: "Reative",
    date: "Sep 2025 - Oct 2025",
    description: "I separated business rules from application services in a Java and Spring Boot codebase using domain-driven design."
  },
  {
    type: "job",
    title: "Front-End Developer",
    place: "Miguel Silva - Saúde e Bem Estar",
    date: "Jan 2025 - Mar 2025",
    description: "I built a React and Vite website for an osteopathy clinic, with a focus on fast page loads and simple navigation."
  },
  {
    type: "job",
    title: "Full-Stack Developer Intern",
    place: "Own Product",
    date: "Sep 2024 - Dec 2024",
    description: "Worked on a full-stack application project, focusing on back-end development with Spring Boot and Domain-Driven Design principles."
  },
  {
    type: "education",
    title: "Bachelor's Degree in Computer Engineering",
    place: "Universidade Lusófona",
    date: "2025 - 2028",
    description: "Studying computer engineering with focus on programming, software development, algorithms, databases and engineering fundamentals."
  },
  {
    type: "education",
    title: "Full-Stack Web Development Certification",
    place: "ETIC",
    date: "2025 - 2026",
    description: "Focused on full-stack web development, including modern front-end and back-end technologies used to build complete web applications."
  }
];

function ExperienceEducation() {
  const { t, pt } = useLanguage();
  const [filter, setFilter] = useState("job");
  const [page, setPage] = useState(0);

  const itemsPerPage = 2;

  const filteredData = data.filter((item) => item.type === filter).map(item => roleText(item, pt));

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = filteredData.slice(
    page * itemsPerPage,
    (page + 1) * itemsPerPage
  );

  const changeFilter = (newFilter) => {
    setFilter(newFilter);
    setPage(0);
  };

  return (
    <section id="experience" className="experience-education">
      <h2 className="section-title">{t("Experience & education", "Experiência e formação")}</h2>

      <div className="filters">
        <button
          className={filter === "job" ? "active" : ""}
          onClick={() => changeFilter("job")}
        >
          {t("Jobs", "Emprego")}
        </button>
        <button
          className={filter === "education" ? "active" : ""}
          onClick={() => changeFilter("education")}
        >
          {t("Education", "Formação")}
        </button>
      </div>

      <div className="experience-education-list">
        {paginatedData.map((item, index) => (
          <div className="experience-education-card" key={item.place}>
            <div className="experience-education-code">
              <span className="line-number">{index + 1 + page * itemsPerPage}</span>
              <div>
                <p>
                  <span className="keyword">const</span>{" "}
                  <span className="variable">{item.type}</span>{" "}
                  <span className="operator">=</span>{" "}
                  <span className="bracket">{"{"}</span>
                </p>
                <p>title: <span className="string">"{item.title}"</span>,</p>
                <p>place: <span className="string">"{item.place}"</span>,</p>
                <p>date: <span className="string">"{item.date}"</span></p>
                <p><span className="bracket">{"}"}</span>;</p>
              </div>
            </div>

            <div className="experience-education-info">
              <span>{item.type === "job" ? t("job", "emprego") : t("education", "formação")}</span>
              <h2>{item.title}</h2>
              <h3>{item.place}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          disabled={page === 0}
        >
          {t("Prev", "Anterior")}
        </button>

        <span>{page + 1} / {totalPages}</span>

        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
          disabled={page === totalPages - 1}
        >
          {t("Next", "Seguinte")}
        </button>
      </div>
    </section>
  );
}

export default ExperienceEducation;