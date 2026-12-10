import "./Home.scss";

const sections = [
  {
    title: "Comenzar",
    description:
      "QC Wiki organiza el conocimiento siguiendo una ruta simple y consistente.",
    steps: [
      {
        title: "MGA Rate",
        description: "Rate y características principales",
      },
      {
        title: "MGA",
        description: "Área de gestión a la que pertenece el conocimiento.",
      },
      {
        title: "Categoría",
        description:
          "General, Requerimientos, Procesos, Documentos o Fuentes.",
      },
      {
        title: "Contenido",
        description: "Artículo o instrucción operativa estructurada.",
      },
    ],
  },
];

function Home() {
  return (
    <main className="home-page">
      <h1 className="home-page__title">QC WIKI</h1>

      <p className="home-page__description">
        Consulta criterios, procesos y documentos de trabajo en una estructura
        común para todas las MGAs.
      </p>

      {sections.map((section) => (
        <section className="home-page__section" key={section.title}>
          <hr className="home-page__divider" />

          <h2>{section.title}</h2>

          {section.description && (
            <p className="home-page__section-description">
              {section.description}
            </p>
          )}

          {section.steps && (
            <ol className="home-page__steps">
              {section.steps.map((step, index) => (
                <li className="home-page__step" key={step.title}>
                  <span className="home-page__step-number">
                    {index + 1}
                  </span>

                  <div className="home-page__step-content">
                    <h3 className="home-page__step-title">
                      {step.title}
                    </h3>

                    <p className="home-page__step-description">
                      {step.description}
                    </p>
                  </div>

                  <span
                    className="home-page__step-chevron"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </main>
  );
}

export default Home;
