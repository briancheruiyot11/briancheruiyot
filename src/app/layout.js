import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ConstellationBackground from "../components/Constellation";
import Preloader from "../components/Preloader"; // Client component
import { Analytics } from "@vercel/analytics/react"; // ✅ Corrected import

export const metadata = {
  title: "Brian's Personal Website",
  description:
    "Software Developer crafting beautiful experiences with modern technologies and design.",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-96x96.png",
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "icon", url: "/favicon-96x96.png", sizes: "96x96" },
      { rel: "icon", url: "/favicon-32x32.png", sizes: "32x32" },
      { rel: "icon", url: "/favicon-16x16.png", sizes: "16x16" },
      { rel: "apple-touch-icon", url: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#6d28d9" },
      { rel: "shortcut icon", url: "/favicon.ico" },
      { rel: "icon", url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6d28d9",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-violet-900">
        <Preloader duration={500} /> {/* Neon pulse preloader */}

        <div className="relative">
          <ConstellationBackground />
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </div>

        {/* ✅ Added Analytics at the bottom of <body> */}
        <Analytics />
      </body>
    </html>
  );
}
