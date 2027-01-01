import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Linkedin } from "lucide-react";

// Direct-link page only: intentionally excluded from search indexing.
export const metadata: Metadata = {
  title: "Leadership | RovaForge",
  description: "Meet the founder and co-founders of RovaForge (Private) Limited.",
  alternates: { canonical: "/leadership" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
  openGraph: { type: "website", url: "https://rovaforge.com/leadership", title: "The People Behind RovaForge", description: "Meet the founder and co-founders of RovaForge (Private) Limited.", siteName: "RovaForge", images: [{ url: "/images/rovaforge-wordmark.png", width: 1200, height: 630, alt: "RovaForge" }] },
  twitter: { card: "summary_large_image", title: "The People Behind RovaForge", description: "Meet the founder and co-founders of RovaForge (Private) Limited.", images: ["/images/rovaforge-wordmark.png"] },
};

type Person = { name: string; role: string; initials: string; linkedin: string };
const founder: Person = { name: "Rusira Thamuditha", role: "Founder", initials: "RT", linkedin: "https://www.linkedin.com/in/rusira-thamuditha-752230216/" };
const coFounders: Person[] = [
  { name: "Shadhir Ameen", role: "Co-Founder", initials: "SA", linkedin: "https://www.linkedin.com/in/shadhir-ameen-7a3236126/" },
  { name: "Nimeth Herath", role: "Co-Founder", initials: "NH", linkedin: "https://www.linkedin.com/in/nimeth-herath/" },
  { name: "Ravindu Hapuarachchi", role: "Co-Founder", initials: "RH", linkedin: "https://www.linkedin.com/in/ravindu-hapuarachchi/" },
  { name: "Chathupa Wickramarathne", role: "Co-Founder", initials: "CW", linkedin: "https://www.linkedin.com/in/chathupa-wickramarathne-b17486218/" },
  { name: "Maneth Dulshan", role: "Co-Founder", initials: "MD", linkedin: "https://www.linkedin.com/in/maneth-dulshan-b382b12" },
];
function PersonCard({ person, featured = false }: { person: Person; featured?: boolean }) {
  return <article className={`leadership-card${featured ? " leadership-card-featured" : ""}`}>
    <div className="leadership-portrait" aria-label={`${person.name} portrait placeholder`}><span>{person.initials}</span><i>ROVAFORGE</i></div>
    <div className="leadership-card-info"><span className="leadership-role">{person.role}</span><h3>{person.name}</h3><a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="leadership-link"><Linkedin size={15}/> LinkedIn profile <ArrowUpRight size={14}/></a></div>
  </article>;
}
export default function LeadershipPage() {
  return <main className="leadership-page">
    <header className="leadership-top"><Link href="/" className="leadership-back"><ArrowLeft size={16}/> ROVAFORGE</Link><span>PEOPLE / LEADERSHIP</span></header>
    <section className="leadership-intro"><div className="kicker"><span className="kicker-mark"/> ROVAFORGE / THE TEAM</div><h1>THE PEOPLE<br/><em>BEHIND THE BUILD.</em></h1><p>Meet the founder and co-founders helping shape RovaForge and the work we create together.</p></section>
    <section className="leadership-section"><div className="leadership-section-heading"><span>01 / FOUNDER</span><h2>Founder</h2></div><PersonCard person={founder} featured/></section>
    <section className="leadership-section leadership-cofounders"><div className="leadership-section-heading"><span>02 / FOUNDING TEAM</span><h2>Co-Founders</h2></div><div className="leadership-grid">{coFounders.map(person => <PersonCard key={person.linkedin} person={person}/>)}</div></section>
    <footer className="leadership-footer"><span>ROVAFORGE (PRIVATE) LIMITED</span><span>ENGINEERING WHAT COMES NEXT</span></footer>
  </main>;
}
