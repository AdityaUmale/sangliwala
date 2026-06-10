import { Cormorant_Garamond, Outfit, Rozha_One } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const rozha = Rozha_One({
  variable: "--font-logo",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata = {
  title: "Sangliwala Showroom | Tradition Woven in Style",
  description: "Explore Sangliwala Showroom's premium collection of ethnic wear, designer sarees, Banarasi silks, and festive wear crafted for every celebration.",
  keywords: "saree, ethnic wear, Banarasi silk, designer saree, Sangliwala Showroom, traditional clothing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable} ${rozha.variable}`}>
      <body>{children}</body>
    </html>
  );
}

