# Mihir Agashe

Use Node 22 or 24. Run npm ci and npm run dev. For production run npm run build and npm start. On Vercel import the GitHub repo as Next.js with default settings, main as the production branch. If the project exists, use Settings → Git → Connect Git Repository instead. No API keys or database needed.

Copy research/template.md to a new Markdown file. Edit the JSON header, put PDFs in public, and set published to true only when the text, date and sources are final. Omit paper when no PDF is available. Edit app/Portfolio.tsx for project and contact information.

SIGNAL screenshot captured from the live dashboard. Fonts distributed through Fontsource.

## ASCII portrait

The renderer reads public/portrait.bin as 256 × 200 unsigned luminance samples, displayed in a 4:5 rectangle. The samples are derived from a grayscale edit of the supplied portrait and contain recognizable facial information. The source photograph is excluded. Canvas draws glyphs with a per-cell depth estimate aligned to this particular portrait. Recalibrate the eye and nose positions in app/renderPortrait.ts when changing the source. No inference or server-side telemetry is required.

## Hero previews

[Desktop](docs/desktop.jpg) · [Mobile](docs/mobile.jpg)

Skill icons come from Simple Icons (CC0), Maltego's site favicon and [Lobe Icons](https://github.com/lobehub/lobe-icons) (Codex icon, MIT). Brand marks belong to their respective owners.
