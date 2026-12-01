import Projects from "./sections/Projects";
import Technologies from "./sections/Technologies";
import Education from "./sections/Education";
import About from "./sections/About";
import Header from "./components/Header";
import ScrollProgress from "./components/ScrollProgress";
import './styles/components/hero.scss';


function App() {
  return (
    <>
      <Header />

      <main className="container" id="page-content">
        <ScrollProgress />
        <section id="home" className="hero">
          <div className="hero__content">
            <p className="hero__profession">Frontend-разработчик (React, JavaScript) — Junior</p>
            <h1 className="hero__title">Мария Погонина</h1>
            <p className="hero__description">
              Разрабатываю веб-интерфейсы на HTML, CSS/SCSS, JavaScript и React.
              Есть опыт коммерческой разработки сайта для заказчика и создания
              клиент-серверного приложения с интеграцией REST API.
            </p>
            <div className="hero__actions">
              <a className="hero__button hero__button--primary" href="#projects">
                Смотреть проекты
              </a>
              <a
                className="hero__button hero__button--secondary"
                href={`${import.meta.env.BASE_URL}documents/resume.pdf`}
                download="Резюме Погонина Мария.pdf"
              >
                Скачать резюме
              </a>
            </div>
          </div>
          <div className="hero__image-frame">
            <svg
              className="hero__clip-definition"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <clipPath id="hero-photo-shape" clipPathUnits="objectBoundingBox">
                  <path d="M .18 0 H .94 Q 1 0 1 .1 V .9 Q 1 1 .94 1 H .06 Q -.01 1 .005 .9 L .1 .1 Q .12 0 .18 0 Z" />
                </clipPath>
              </defs>
            </svg>

            <img
              src={`${import.meta.env.BASE_URL}images/hero.JPG`}
              alt="Мария Погонина"
              className="hero__image"
            />
            <p className="hero__location">Москва</p>
          </div>
        </section>

        <div className="profile-sections">
          <About />
          <Education />
        </div>

        <Technologies />

        <Projects />
      </main>
      <footer className="footer">
        <div className="container footer__content">
          <span>Мария Погонина</span>
        </div>
      </footer>
    </>
  );
}

export default App;
