import { skills } from "../profile";
export default function Skills() {
  return (
    <>
      <h1>Technical skills</h1>
      {skills.map(([group, items]) => (
        <article key={group}>
          <h2>{group}</h2>
          <p>{items}</p>
        </article>
      ))}
    </>
  );
}
