export default function Technology() {
  const technologySets = [
    {
      title: "Programming Languages",
      items: [
        { name: "Java", icon: "java/java-original" },
        { name: "JavaScript", icon: "javascript/javascript-original" },
        { name: "TypeScript", icon: "typescript/typescript-original" },
        { name: "Python", icon: "python/python-original" },
        { name: "C", icon: "c/c-original" },
        { name: "C++", icon: "cplusplus/cplusplus-original" },
        { name: "HTML", icon: "html5/html5-original" },
        { name: "CSS", icon: "css3/css3-original" },
      ],
    },
    {
      title: "Frameworks/Libraries",
      items: [
        { name: "Spring Boot", icon: "spring/spring-original" },
        { name: "React.js", icon: "react/react-original" },
        { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
        { name: "Bootstrap", icon: "bootstrap/bootstrap-original" },
        { name: "GraphQL", icon: "graphql/graphql-plain" },
        { name: ".NET", icon: "dotnetcore/dotnetcore-original" },
        { name: "jQuery", icon: "jquery/jquery-original" },
      ],
    },
    {
      title: "Tools",
      items: [
        { name: "Git", icon: "git/git-original" },
        { name: "GitHub", icon: "github/github-original" },
        { name: "MySQL", icon: "mysql/mysql-original" },
        { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
        { name: "Figma", icon: "figma/figma-original" },
        { name: "Netlify", icon: "netlify/netlify-original" },
        { name: "ViteJS", icon: "vitejs/vitejs-original" },
        { name: "Postman", icon: "postman/postman-original" },
        { name: "VS Code", icon: "vscode/vscode-original" },
        { name: "IntelliJ IDEA", icon: "intellij/intellij-original" },
      ],
    },
  ];

  return (
    <section className="technology-section" aria-label="Core technology groups">
      <div className="container technology-grid reveal">
        {technologySets.map((set) => (
          <article className="technology-card" key={set.title}>
            <h3 className="technology-card-title">{set.title}</h3>
            <div className="technology-items" aria-label={`${set.title} technologies`}>
              {set.items.map((item) => (
                <div className="technology-item" key={item.name}>
                  <span className="technology-icon">
                    <img
                      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${item.icon}.svg`}
                      alt={`${item.name} logo`}
                      loading="lazy"
                    />
                  </span>
                  <span className="technology-name">{item.name}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
