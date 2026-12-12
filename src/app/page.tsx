import Link from "next/link";
import { projects, github } from "./profile";
export default function Home() {
  return (
    <>
      <small>Senior Applied AI Engineer</small>
      <h1>AI tools for editors, analysts and support teams.</h1>
      <p>
        I build workflows that let people inspect the evidence behind an answer
        and decide when to step in.
      </p>
      <section>
        {projects.map(([name, slug, summary]) => (
          <article key={slug}>
            <h2>
              <a href={github + "/" + slug}>{name} ↗</a>
            </h2>
            <p>{summary}</p>
          </article>
        ))}
      </section>
      <Link href="/experience">Explore my experience →</Link>
    </>
  );
}
