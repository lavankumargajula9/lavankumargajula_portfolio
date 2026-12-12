import { github, projects } from "../profile";
export default function Projects() {
  return (
    <>
      <h1>Public projects</h1>
      {projects.map(([name, slug, summary]) => (
        <article key={slug}>
          <h2>{name}</h2>
          <p>{summary}</p>
          <a href={github + "/" + slug}>View {name} on GitHub ↗</a>
        </article>
      ))}
    </>
  );
}
