import { experience } from "../profile";
export default function Experience() {
  return (
    <>
      <h1>Experience</h1>
      {experience.map(([name, period, role, summary]) => (
        <article key={name}>
          <small>{period}</small>
          <h2>{name}</h2>
          <strong>{role}</strong>
          <p>{summary}</p>
        </article>
      ))}
    </>
  );
}
