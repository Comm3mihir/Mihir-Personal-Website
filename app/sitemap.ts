export default function sitemap() {
  return [
    {
      url:
        "https://" +
        (process.env.VERCEL_PROJECT_PRODUCTION_URL ||
          "mihir-portfolio.vercel.app") +
        "/",
    },
  ];
}
