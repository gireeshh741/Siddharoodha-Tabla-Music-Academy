import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_Kannada } from "next/font/google";
import "./globals.css";
const display=Cormorant_Garamond({subsets:["latin"],variable:"--font-display"}); const body=Inter({subsets:["latin"],variable:"--font-body"}); const kannada=Noto_Serif_Kannada({subsets:["kannada"],variable:"--font-kannada"});
export const metadata:Metadata={metadataBase:new URL("https://example.com"),title:{default:"Sri Siddharoodha Tabla and Music Academy | Tabla & Indian Classical Music",template:"%s | Sri Siddharoodha Academy"},description:"Sri Siddharoodha Tabla and Music Academy offers structured learning in Tabla and Indian classical music, helping students build rhythm, technique, discipline and musical expression.",keywords:["tabla classes","Indian classical music","tabla academy"],robots:{index:true,follow:true},openGraph:{type:"website",siteName:"Sri Siddharoodha Tabla and Music Academy"},twitter:{card:"summary_large_image"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${display.variable} ${body.variable} ${kannada.variable}`}>{children}</body></html>}
