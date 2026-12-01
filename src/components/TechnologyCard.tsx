import type TechnologyGroup from "../types/TechnologyGroup";

function TechnologyCard({ technology }: { technology: TechnologyGroup }) {
  return (
    <section className="technology-group">
      <h3 className="technology-group__title">{technology.groupName}</h3>
      <ul className="technology-group__list">
        {technology.technologies.map((tech) => (
          <li className="technology-group__item" key={tech.name}>
            {tech.icon && <img className="technology-group__icon" src={`${import.meta.env.BASE_URL}${tech.icon.replace(/^\//, "")}`} alt="" />}
            <span>{tech.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TechnologyCard;
