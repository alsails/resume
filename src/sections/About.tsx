import { useEffect, useRef, useState } from "react";
import "../styles/components/about.scss";

const email = "mash.pogonina2014@yandex.ru";

function About() {
  const [copyStatus, setCopyStatus] = useState("");
  const [hintSuppressed, setHintSuppressed] = useState(false);
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (statusTimer.current) clearTimeout(statusTimer.current);
    };
  }, []);

  async function copyEmail() {
    setHintSuppressed(true);
    if (statusTimer.current) clearTimeout(statusTimer.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Скопировано");
    } catch {
      setCopyStatus("Не удалось скопировать");
    }
    statusTimer.current = setTimeout(() => setCopyStatus(""), 3000);
  }

  return (
    <section className="about" id="about">
      <h2>Обо мне</h2>
      <p>
        Мне интересно создавать цифровые продукты, которые помогают людям решать
        повседневные задачи. Работаю над сайтами и веб-приложениями: создаю
        адаптивные интерфейсы, формы и навигацию, подключаю API. Уделяю внимание
        тому, как интерфейс выглядит и как с ним взаимодействуют. Развиваюсь во
        frontend-разработке и изучаю TypeScript.
      </p>
      <div className="about__contacts">
        <a href="https://t.me/al_sails" target="_blank" rel="noopener noreferrer">
          <img src={`${import.meta.env.BASE_URL}images/technologies/send.svg`} alt="" />
          <span>@al_sails</span>
        </a>
        <div className="about__email" onMouseEnter={() => setHintSuppressed(false)} onFocus={() => setHintSuppressed(false)}>
          <button type="button" onClick={copyEmail} aria-label={`Скопировать адрес ${email}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></svg>
            <span>{email}</span>
          </button>
          {!copyStatus && !hintSuppressed && <span className="about__copy-hint" aria-hidden="true">Скопировать почту</span>}
          <span className="about__status" role="status">{copyStatus}</span>
        </div>
        <a href="https://github.com/alsails" target="_blank" rel="noopener noreferrer">
          <img src={`${import.meta.env.BASE_URL}images/technologies/github.svg`} alt="" />
          <span>@alsails</span>
        </a>
      </div>
    </section>
  );
}

export default About;
