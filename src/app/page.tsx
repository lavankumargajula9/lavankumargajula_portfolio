import Image from "next/image";
import Link from "next/link";
import { github, projects } from "./profile";

export default function Home() {
  return (
    <>
      <small>Featured work · Complex / Firefly</small>
      <h1>Sneaker imagery for editorial teams</h1>
      <p>
        At Complex NTWRK, I connected ComfyUI to the editorial CMS so editors
        could create sneaker visuals within their publishing workflow.
      </p>
      <figure>
        <Image
          src="/concept.jpg"
          width={2172}
          height={724}
          unoptimized
          loading="eager"
          alt="An ivory and green sneaker on a neutral studio floor and a wet street"
        />
        <figcaption>
          Fashion Studio · Independent AI concept study for the public code example.
        </figcaption>
      </figure>
      <article className="featured">
        <h2>{projects[0][0]}</h2>
        <p>{projects[0][2]}</p>
        <a href={github + "/" + projects[0][1]}>Explore the workflow and tests ↗</a>
      </article>
      <section aria-label="More projects">
        {projects.slice(1).map(([name, slug, summary]) => (
          <article key={slug}>
            <h2><a href={github + "/" + slug}>{name} ↗</a></h2>
            <p>{summary}</p>
          </article>
        ))}
      </section>
      <Link href="/experience">Explore my experience →</Link>
    </>
  );
}
