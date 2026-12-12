import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource/instrument-serif/latin.css";
import "./globals.css";

const title = "AI Agents, Machine Learning & Secure Cloud | Metrova";
const description = "Metrova builds AI agents, machine learning systems and secure cloud infrastructure. Work with us to automate workflows and bring AI into production.";

export const metadata = {
  metadataBase: new URL("https://metrova.in"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Metrova",
    locale: "en_IN",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
