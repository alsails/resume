type Technology = {
  name: string;
  icon?: string;
};

type TechnologyGroup = {
  groupName: string;
  technologies: Technology[];
};

export default TechnologyGroup;
