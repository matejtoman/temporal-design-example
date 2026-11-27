import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: { default: "Temporal Brand Hub", template: "%s · Temporal Brand Hub" },
  description: "Self-serve Cosmic Pop brand standards, assets and tools for Temporal marketing.",
};

// Runs before paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem('bh-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Inter + Space Mono until Aeonik is licensed for web: point --font-sans at it in globals.css. */}
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="shell">
          <Sidebar />
          <main id="main" className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
