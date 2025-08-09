import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Image from "next/image";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      {/* Watermark */}
      <Image
        src="/demo-assets/watermark.png"
        alt="Watermark"
        width={200}
        height={30}
        className="watermark"
      />
    </>
  );
}
