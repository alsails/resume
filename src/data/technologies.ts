import type TechnologyGroup from "../types/TechnologyGroup";

const technologies: TechnologyGroup[][] = [
  [
    {
      groupName: "Frontend-разработка",
      technologies: [
        { name: "HTML5", icon: "/images/technologies/html5.svg" },
        { name: "CSS3", icon: "/images/technologies/css.svg" },
        { name: "SCSS / Sass", icon: "/images/technologies/sass.svg" },
        { name: "JavaScript (ES6+)", icon: "/images/technologies/javascript.svg" },
        { name: "React", icon: "/images/technologies/react.svg" },
        { name: "React Router", icon: "/images/technologies/reactrouter.svg" },
        { name: "Vite", icon: "/images/technologies/vite.svg" },
      ],
    },
    {
      groupName: "Инструменты разработки",
      technologies: [
        { name: "Git", icon: "/images/technologies/git.svg" },
        { name: "GitHub", icon: "/images/technologies/github.svg" },
        { name: "Atlassian Jira", icon: "/images/technologies/jira.svg" },
        { name: "Atlassian Confluence", icon: "/images/technologies/confluence.svg" },
        { name: "Postman", icon: "/images/technologies/postman.svg" },
      ],
    },
  ],
  [
    {
      groupName: "Вёрстка и адаптивность",
      technologies: [
        { name: "CSS Grid", icon: "/images/technologies/grid-2x2.svg" },
        { name: "Flexbox", icon: "/images/technologies/layers.svg" },
        { name: "Media Queries", icon: "/images/technologies/smartphone.svg" },
        { name: "Адаптивная вёрстка", icon: "/images/technologies/monitor-smartphone.svg" },
        { name: "Семантическая вёрстка", icon: "/images/technologies/file-code-2.svg" },
        { name: "SCSS Modules", icon: "/images/technologies/braces.svg" },
      ],
    },
  ],
  [
    {
      groupName: "Дополнительные технологии",
      technologies: [
        { name: "Java", icon: "/images/technologies/java.svg" },
        { name: "Spring Boot", icon: "/images/technologies/spring.svg" },
        { name: "MySQL", icon: "/images/technologies/mysql.svg" },
        { name: "Express.js", icon: "/images/technologies/express.svg" },
      ],
    },
    {
      groupName: "Базовые знания",
      technologies: [
        { name: "TypeScript", icon: "/images/technologies/typescript.svg" },
        { name: "Node.js", icon: "/images/technologies/nodedotjs.svg" },
        { name: "SQL", icon: "/images/technologies/database.svg" },
        { name: "PostgreSQL", icon: "/images/technologies/postgresql.svg" },
      ],
    },
    {
      groupName: "API и интеграции",
      technologies: [
        { name: "REST API", icon: "/images/technologies/code-xml.svg" },
        { name: "HTTP", icon: "/images/technologies/network.svg" },
        { name: "JSON", icon: "/images/technologies/braces.svg" },
        { name: "EmailJS", icon: "/images/technologies/send.svg" },
      ],
    },
  ],
];

export default technologies;
