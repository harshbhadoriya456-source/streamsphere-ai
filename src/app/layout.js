import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "StreamSphere AI — Futuristic Cinematic OS",
  description: "A futuristic cinematic operating system where movies exist in space and users navigate stories instead of browsing cards. Powered by AI.",
  keywords: ["movies", "AI", "film discovery", "cinema", "streaming"],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full" style={{ background: "#020408" }}>
        {children}
      </body>
    </html>
  );
}
