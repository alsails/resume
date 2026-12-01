import technologies from "../data/technologies";
import TechnologyCard from "../components/TechnologyCard";
import "../styles/components/technologies.scss";

function Technologies() {
  return (
    <section id="technologies">
      <h2>Технологии и инструменты</h2>

      <div className="technologies__columns">
        {technologies.map((column) => (
          <div className="technologies__column" key={column[0].groupName}>
            {column.map((group) => (
              <TechnologyCard key={group.groupName} technology={group} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Technologies;
