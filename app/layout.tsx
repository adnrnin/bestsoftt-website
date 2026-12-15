import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bestsoft-it.com"),
  title: "BESTSOFTT | Enterprise Software, Cybersecurity & Commerce Engineering",
  description:
    "BESTSOFTT LLC (Ocean View, DE) architects zero-trust cloud systems, fraud-resilient payment infrastructure, and sub-second headless commerce platforms.",
  keywords: [
    "BESTSOFTT",
    "BESTSOFTT LLC",
    "Enterprise Software Engineering",
    "Zero-Trust Cloud Security",
    "PCI-DSS Checkout Architecture",
    "Edge Fraud Defense",
    "Headless Commerce",
    "Next.js Enterprise",
    "Ocean View Delaware",
  ],
  authors: [{ name: "BESTSOFTT LLC" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "BESTSOFTT | Enterprise Software, Cybersecurity & Commerce Engineering",
    description:
      "We architect zero-trust cloud systems, fraud-resilient payments, and sub-second commerce infrastructure.",
    url: "https://bestsoft-it.com",
    siteName: "BESTSOFTT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#F8FAFC] text-[#0F172A] font-sans antialiased min-h-screen selection:bg-blue-700 selection:text-white">
        {children}
      </body>
    </html>
  );
}
