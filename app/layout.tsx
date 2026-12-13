import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Mayur Joshi – Frontend & Mobile Developer",
  description: "Portfolio of Mayur Joshi: React and React Native projects, UX case studies, experience and skills.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.className}>
      <body>
        <header className="bar"><div className="wrap">
          <a className="brand" href="/">Mayur Joshi</a>
          <nav aria-label="Main"><ul>
            {[["About", "about"], ["Work", "projects"], ["Cases", "cases"], ["Resume", "experience"], ["Contact", "contact"]].map(([l, id]) => (
              <li key={id}><a href={`/#${id}`}>{l}</a></li>
            ))}
          </ul></nav>
        </div></header>
        {children}
        <footer><div className="wrap">© 2026 Mayur Joshi</div></footer>
      </body>
    </html>
  );
}
