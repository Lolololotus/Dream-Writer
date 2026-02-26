import type { Metadata } from "next";
import { Nanum_Myeongjo } from "next/font/google";
import "./globals.css";
import TextureOverlay from "@/components/TextureOverlay";
import ParticleEffect from "@/components/ParticleEffect";

const nanumMyeongjo = Nanum_Myeongjo({
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  variable: "--font-nanum-myeongjo",
});

export const metadata: Metadata = {
  title: "드림 라이터 (Dream Writer)",
  description: "꿈을 기록하고 시적인 영감을 얻는 어린이를 위한 공간",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${nanumMyeongjo.variable} antialiased`}
      >
        <TextureOverlay />
        <ParticleEffect />
        {children}
      </body>
    </html>
  );
}
