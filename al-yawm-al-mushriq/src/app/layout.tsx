import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "اليوم المشرق — مكتبة وقرطاسية | المدينة المنورة",
  description:
    "متجر مكتبة اليوم المشرق في المدينة المنورة: كتب، دفاتر، أدوات مدرسية ومكتبية، رسم وفنون، وطلبات المدارس والجهات عبر واتساب.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-sans antialiased bg-[#F7F6F2] text-[#132A4A]">
        {children}
      </body>
    </html>
  );
}
