import { projectText } from "../../translation";
import { useLanguage } from "../../Language";
import { useMemo, useState, useEffect, useRef } from "react";
import { projectData } from "../../ProjectData";
import "./newPage1.css";

function NewPage1({ project: original, onOpen, activeFilter, setActiveFilter, limit }) {
  const { t, pt } = useLanguage();
  const selectedProject = useMemo(() => original && projectText(original, pt), [original, pt]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const filters = [
    { label: t("All", "Todos"), value: "all" },
    { label: "Full Stack", value: "fullstack" },
    { label: "Front End", value: "frontend" },
    { label: "Back End", value: "backend" }
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === "frontend") {
      return projectData.filter((project) => project.type === 2);
    }

    if (activeFilter === "backend") {
      return projectData.filter((project) => project.type === 1);
    }

    if (activeFilter === "fullstack") {
      return projectData.filter((project) => project.type === 3);
    }

    return projectData;
  }, [activeFilter]);

  const getProjectType = (type) => {
    if (type === 1) {
      return "Back End";
    }

    if (type === 2) {
      return "Front End";
    }

    if (type === 3) {
      return "Full Stack";
    }

    return "Project";
  };

  const nextImage = () => {
    if (!selectedProject) {
      return;
    }

    setActiveImageIndex((currentIndex) =>
      currentIndex === selectedProject.images.length - 1 ? 0 : currentIndex + 1
    );
  };

  const previousImage = () => {
    if (!selectedProject) {
      return;
    }

    setActiveImageIndex((currentIndex) =>
      currentIndex === 0 ? selectedProject.images.length - 1 : currentIndex - 1
    );
  };

  const getSiteLink = (project) => {
    if (project.informationPage && project.informationPage.siteLink) {
      return project.informationPage.siteLink;
    }

    return null;
  };

  const viewer = useRef(null);

  useEffect(() => {
    viewer.current?.focus({ preventScroll: true });
  }, [selectedProject]);

  if (selectedProject) {
    return (
      <section className="viewer" tabIndex={-1} ref={viewer} onKeyDown={event => {
        if (event.key === "ArrowRight") nextImage();
        if (event.key === "ArrowLeft") previousImage();
        if (event.key === "Escape") onOpen(null);
      }}>
        <button className="back-grid" onClick={() => onOpen(null)}>{t("← All projects", "← Todos os projetos")}</button>
        <div className="project-lightbox-content">
          <div className="project-lightbox-media">
            <button
              type="button"
              className="project-media-arrow"
              aria-label={t("Previous image", "Imagem anterior")} onClick={previousImage}
            >
              {"<"}
            </button>

            <img
              key={activeImageIndex} src={selectedProject.images[activeImageIndex]}
              alt={selectedProject.title}
              className="project-lightbox-image"
            />

            <button
              type="button"
              className="project-media-arrow"
              aria-label={t("Next image", "Imagem seguinte")} onClick={nextImage}
            >
              {">"}
            </button>
          </div>

          <div className="project-image-dots">
            {selectedProject.images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                className={`project-image-dot ${
                  activeImageIndex === index ? "active" : ""
                }`}
                onClick={() => setActiveImageIndex(index)}
                aria-label={t("Open project image ", "Abrir imagem ") + (index + 1)}
              ></button>
            ))}
          </div>

          <div className="project-lightbox-info">
            <span className="project-lightbox-type">
              {getProjectType(selectedProject.type)}
            </span>

            <h3>{selectedProject.title}</h3>

            <p>{selectedProject.description}</p>

            <div className="project-links">
              {selectedProject.gitLink && (
                <a
                  href={selectedProject.gitLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              )}

              {getSiteLink(selectedProject) && (
                <a
                  href={getSiteLink(selectedProject)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Live Project", "Abrir site")}
                </a>
              )}
            </div>
          </div>

          {selectedProject.youtubeID && (
            <div className="project-video">
              <h4>{selectedProject.videoTitle || "Project Video"}</h4>

              <iframe
                src={`https://www.youtube.com/embed/${selectedProject.youtubeID}`}
                title={selectedProject.videoTitle || selectedProject.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="newPage1-page">
      <h2 className="section-title">{t("Projects", "Projetos")}</h2>
      <div className="projects-filters">
        {filters.map((filter) => (
          <button
            key={filter.value} aria-pressed={activeFilter === filter.value}
            type="button"
            className={`projects-filter ${
              activeFilter === filter.value ? "active" : ""
            }`}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.slice(0, limit).map(item => projectText(item, pt)).map((project, index) => (
          <button
            key={project.id}
            type="button"
            className="project-card"
            onClick={() => onOpen(projectData.find(item => item.id === project.id))}
          >
            <div className="project-card-top">
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="project-type">{getProjectType(project.type)}</span>
            </div>

            <div className="project-image-wrapper">
              <img
                loading="lazy" src={project.images[0]}
                alt={project.title}
                className="project-preview-image"
              />
            </div>

            <div className="project-card-info">
              <div className="project-card-title">
                {project.iconImage && (
                  <img
                    src={project.iconImage}
                    alt=""
                    className="project-tech-icon"
                  />
                )}

                <h3>{project.title}</h3>
              </div>

              <p>{project.description}</p>
            </div>

            <div className="project-card-footer">
              <span>{t("View project", "Ver projeto")}</span>
              <span>↗</span>
            </div>
          </button>
        ))}
      </div>

    </section>
  );
}

export default NewPage1;
