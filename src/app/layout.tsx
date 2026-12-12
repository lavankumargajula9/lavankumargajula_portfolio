import Link from "next/link";
import "./globals.css";
import { resume } from "./profile";

export const metadata = {
  title: "Lavan Kumar Gajula | Applied AI Engineer",
  description:
    "Public projects in AI evaluation, fashion technology and data quality.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/">Lavan Kumar Gajula</Link>
          <nav aria-label="Main">
            {["projects", "experience", "skills", "about", "contact"].map(
              (page) => (
                <Link key={page} href={"/" + page}>
                  {page}
                </Link>
              ),
            )}
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          Las Vegas, NV <a href={resume}>Full résumé ↗</a>
        </footer>
      </body>
    </html>
  );
}
