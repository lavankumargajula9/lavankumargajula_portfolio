import { github } from "../profile";
export default function Contact() {
  return (
    <>
      <h1>Get in touch</h1>
      <p>
        <a href="mailto:lavankumargajula9@gmail.com">
          lavankumargajula9@gmail.com
        </a>
      </p>
      <nav>
        <a href={github}>GitHub ↗</a>
        <a href="https://www.linkedin.com/in/lavan-gajula-a70a7b1a0/">
          LinkedIn ↗
        </a>
      </nav>
    </>
  );
}
