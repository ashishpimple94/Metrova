import "./globals.css";

export const metadata = {
  title: "Metrova – AI, ML and secure cloud",
  description: "Multi-page website for Metrova, a startup building agentic AI, machine learning, cloud and cloud security solutions, and its social media agent product Zorvyn. Visitors browse Home, Solutions (tabbed), Zorvyn, Security, About and Contact pages, try a quick solution finder, a Zorvyn approval demo and send an enquiry. Clean editorial look in warm paper tones with a vermilion accent, similar to a consultancy or SaaS marketing site.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Hanken+Grotesk:wght@300..700&family=Instrument+Serif:ital@0;1&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
