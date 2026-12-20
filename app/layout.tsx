import type { Metadata } from "next";
import { Abhaya_Libre, Inter, Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { SITE } from "@/lib/site";
import "./globals.css";

const abhaya = Abhaya_Libre({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-abhaya" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic",
  description:
    "Trusted physiotherapy & rehabilitation clinic in Narsingi, Hyderabad — neuro rehabilitation, post-operative recovery, sports injury rehab and pain management.",
  icons: { icon: "/images/cropped-Procare-icon-192x192.png", apple: "/images/cropped-Procare-icon-192x192.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${abhaya.variable} ${poppins.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link sr-only" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
