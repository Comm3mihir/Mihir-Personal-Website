import Portfolio from "./Portfolio";
import Markdown from "react-markdown";
import { readFileSync, readdirSync } from "node:fs";
export default function Page() {
  return (
    <Portfolio>
      {readdirSync("research")
        .filter((f) => f.endsWith(".md"))
        .map((file) => {
          const [header, ...body] = readFileSync(
            "research/" + file,
            "utf8",
          ).split("\n---\n");
          const { title, date, topic, paper, published } = JSON.parse(header);
          if (!published) return null;
          const content = body.join("\n---\n");
          return (
            <details key={file}>
              <summary>
                {title}
                <small>
                  {topic} · {date} ·{" "}
                  {Math.ceil(content.trim().split(/\s+/).length / 220)} min read
                </small>
              </summary>
              <article>
                <Markdown>{content}</Markdown>
                {paper && (
                  <a href={paper} download>
                    Download paper ↓
                  </a>
                )}
              </article>
            </details>
          );
        })}
    </Portfolio>
  );
}
