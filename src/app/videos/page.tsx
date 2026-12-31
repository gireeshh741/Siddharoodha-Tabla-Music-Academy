import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Play } from "lucide-react";
import { Shell } from "@/components/SiteShell";
import { academyVideos, youtubeChannel } from "@/data/videos";

export const metadata: Metadata = {
  title: "Videos & Performances",
  description: "Watch tabla and Indian classical music performances from Sri Siddharoodha Tabla and Music Academy.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return <Shell><main className="pt-28"><section className="relative overflow-hidden bg-ink py-20 text-cream"><div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#c79a3b_1px,transparent_1px)] [background-size:24px_24px]"/><div className="container relative max-w-4xl text-center"><p className="eyebrow">ACADEMY MEDIA</p><h1 className="mt-4 font-display text-5xl sm:text-6xl">Rhythm, Shared in Performance</h1><p className="mx-auto mt-6 max-w-2xl leading-8 text-cream/75">Watch selected performances and academy moments from Sri Siddharoodha Tabla and Music Academy.</p></div></section><section className="bg-cream py-20"><div className="container"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">WATCH & LISTEN</p><h2 className="mt-3 font-display text-4xl text-wine">Academy Video Library</h2></div><Link href={youtubeChannel} target="_blank" rel="noreferrer" className="inline-flex items-center border border-gold px-5 py-3 text-sm font-semibold text-wine hover:bg-gold">Visit YouTube Channel <ExternalLink className="ml-2 h-4"/></Link></div><div className="grid gap-8 lg:grid-cols-2">{academyVideos.map((video, index) => <article className={`overflow-hidden border border-[#dfd1bd] bg-[#fffdf8] ${index === 0 ? "lg:col-span-2" : ""}`} key={video.id}><div className={`relative bg-ink ${index === 0 ? "aspect-video" : "aspect-video"}`}><iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div><div className="flex items-start justify-between gap-5 p-6"><div><p className="eyebrow">{video.label}</p><h2 className="mt-3 font-display text-3xl text-wine">{video.title}</h2></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold text-gold"><Play className="ml-0.5 h-4 fill-current"/></span></div></article>)}</div><p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-7 text-muted">Videos are played directly from the academy’s official YouTube channel. This site does not host or provide video downloads.</p></div></section></main></Shell>;
}
