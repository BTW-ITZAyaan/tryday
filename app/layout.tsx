import type { Metadata, Viewport } from "next";
import "@fontsource-variable/syne";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tryday: try the job before you choose the career",
  description:
    "Do a real work task from finance, marketing or coding, tell us how it felt, and get a report on which kind of work fits you. Then take on real tasks from real companies.",
  openGraph: {
    title: "Tryday: try the job before you choose the career",
    description:
      "Short, real work trials for students and career switchers. Find out what you actually enjoy doing.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

// Runs before the page paints. Adds "js" so scroll-reveal styles only apply when
// scripts work. If the effects haven't started after 4 seconds, everything is
// shown anyway, so content can never stay hidden.
const earlyScript = `document.documentElement.classList.add("js");setTimeout(function(){if(!document.documentElement.dataset.fx){document.documentElement.classList.add("reveal-all")}},4000);`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
        {children}
      </body>
    </html>
  );
}