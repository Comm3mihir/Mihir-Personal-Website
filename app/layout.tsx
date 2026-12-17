import "@fontsource-variable/inter/index.css";
import "@fontsource/instrument-serif/latin-italic.css";
import "./style.css";
const title = "Mihir Agashe — Technology & Intelligence";
const description =
  "Independent work in artificial intelligence, geopolitical research and business analytics, including SIGNAL.";
export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Mihir Agashe",
              sameAs: [
                "https://github.com/Comm3mihir",
                "https://www.linkedin.com/in/mihiragashe/",
                "https://www.behance.com/mihiragashe",
              ],
              knowsAbout: [
                "Computer Engineering",
                "Artificial intelligence",
                "Strategic intelligence",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
