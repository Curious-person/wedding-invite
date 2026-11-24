
import type { Metadata } from "next";
import { Parisienne } from "next/font/google";
import "./globals.css";

const parisienne = Parisienne({
  variable: "--font-parisienne",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wedding-invite-tawny-one.vercel.app/"),

  title: "Noli & Eling — You are invited",
  description:
    "12/12 · 7:00 AM · Transfiguration of Christ Parish Church",

  openGraph: {
    title: "Noli & Eling — You are invited",
    description:
      "12/12 · 7:00 AM · Transfiguration of Christ Parish Church",
    url: "/",
    siteName: "Noli & Eling",
    images: [
      {
        url: "/images/Noli%20(1).png",
        width: 1200,
        height: 630,
        alt: "Noli & Eling Wedding Invitation",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Noli & Eling — You are invited",
    description:
      "12/12 · 7:00 AM · Transfiguration of Christ Parish Church",
    images: ["/images/Noli%20(1).png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${parisienne.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
