import education from "../data/education";
import "../styles/components/education.scss";

function Education() {
  return (
    <section className="education">
      <h2>Образование</h2>
      <ol className="education__list">
        {education.map((item) => (
          <li className="education__item" key={item.institution}>
            <p className="education__period">{item.period}</p>
            <h3 className="education__institution">{item.institution}</h3>
            <p className="education__description">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Education;
