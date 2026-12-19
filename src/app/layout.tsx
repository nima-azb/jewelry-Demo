import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./dorrin.css";

export const metadata: Metadata = {
  title: "جواهری دُرّین | هنرِ ماندگار در تراشِ نور و سنگ",
  description:
    "گالری جواهرات فاخر دُرّین در فرشته تهران؛ انگشتر تک‌نگین الماس، سرویس گردنبند و گوشواره الماس برلیان و دستبند تنیس الماس.",
  icons: {
    icon: [{ url: "favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta name="theme-color" content="#161310" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
