import groups from "../../presets/projects.json" with { type: "json" };

// כל הפרויקטים ברשימה אחת, לפי הסדר ב-projects.json. group הוא שם הקבוצה

const projects = groups.flatMap((group) =>
  group.projects.map((project) => ({ ...project, group: group.title })),
);

export { projects };
