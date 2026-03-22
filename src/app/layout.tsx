import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'Sweet Delights Bakery - Freshly Baked Goods & Custom Cakes',
  description: 'Experience the best of artisanal baking at Sweet Delights Bakery. Handcrafted breads, pastries, custom cakes, and more, made with love and the finest ingredients.',
  keywords: ["bakery, custom cakes, fresh bread, pastries, artisanal, sweet treats, local bakery, Sweet Delights"],
  openGraph: {
    "title": "Sweet Delights Bakery",
    "description": "Experience the best of artisanal baking at Sweet Delights Bakery. Handcrafted breads, pastries, custom cakes, and more, made with love and the finest ingredients.",
    "url": "https://www.sweetdelights.com",
    "siteName": "Sweet Delights Bakery",
    "images": [
      {
        "url": "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dorw4p",
        "alt": "Assorted fresh pastries on display"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Sweet Delights Bakery",
    "description": "Experience the best of artisanal baking at Sweet Delights Bakery. Handcrafted breads, pastries, custom cakes, and more, made with love and the finest ingredients.",
    "images": [
      "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dorw4p"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
