import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Network } from "lucide-react";

const entries = {
  rovaforge: { code: "00 / ROOT", title: "RovaForge", type: "Company ecosystem", description: "The RovaForge project ecosystem brings together connected engineering domains and project branches. This page provides a high-level entry point to the structure.", parent: null, children: ["Agri-Tech", "water-rovers", "Security"] },
  "Agri-Tech": { code: "01 / DOMAIN", title: "Agri-Tech ", type: "Agri Tech with advanced technology", description: "Transforming agriculture through intelligent automation, precision engineering, robotics, and advanced technologies to create smarter, more efficient, and sustainable farming solutions.", parent: "rovaforge", children: ["crop-protection", "helping"] },
  "water-rovers": { code: "02 / DOMAIN", title: "Med-Tech", type: "Improve Healthcare Systems", description: "Driving medical technology forward through intelligent devices, connected healthcare systems, and advanced monitoring solutions that support clinical decision-making, improve patient care, and enhance healthcare efficiency.", parent: "rovaforge", children: [] },
  "Security": { code: "03 / DOMAIN", title: "Security", type: "Security Systems", description: "Advancing security through intelligent surveillance, automated monitoring, and smart protection systems designed to detect threats, enhance situational awareness, and safeguard people, property, and environments.", parent: "rovaforge", children: [] },
  "crop-protection": { code: "01.1 / BRANCH", title: "Crop Protection", type: "Maximize the Return", description: "Enhancing crop protection through intelligent monitoring, precision technologies, and automated solutions that detect threats, reduce crop damage, and support sustainable agricultural productivity.", parent: "Agri-Tech", children: [] },
  helping: { code: "01.2 / BRANCH", title: "Helping", type: "Assistive and task-oriented robotics", description: "A branch for assistive and task-oriented Robotic platforms for Farms, organised by their form and intended interaction model.", parent: "Agri-Tech", children: ["Robotics", "Harvest-To-Product"] },
  Robotics: { code: "01.2.1 / PLATFORM", title: "Robotics", type: "Robotic platforms for Farms", description: "Developing intelligent agricultural rovers that combine robotics, AI, and precision sensing to automate field operations, monitor crop health, protect plants, and improve farming efficiency.", parent: "helping", children: [] },
  "Harvest-To-Product": { code: "01.2.2 / PLATFORM", title: "Harvest To Product", type: "Process beyond the Farm", description: "Improving the handling, storage, processing, and transportation of agricultural produce through intelligent technologies and automated solutions to minimise losses, preserve quality, extend shelf life, and enhance supply-chain efficiency.", parent: "helping", children: [] },
} as const;

type Slug = keyof typeof entries;
const labels: Record<Slug, string> = {
  rovaforge: "RovaForge", "Agri-Tech": "Agri-Tech", "water-rovers": "Med-Tech", "Security": "Security", "crop-protection": "Crop Protection", helping: "Helping", Robotics: "Robotics", "Harvest-To-Product": "Harvest To Product",
};

export function generateStaticParams() { return Object.keys(entries).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = entries[slug as Slug];
  if (!entry) return { title: "Project not found | RovaForge", robots: { index: false, follow: false } };
  return {
    title: `${entry.title} | RovaForge Projects`,
    description: entry.description,
    alternates: { canonical: `/projects-architecture/${slug}` },
    robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
    openGraph: { type: "website", url: `https://rovaforge.com/projects-architecture/${slug}`, title: `${entry.title} | RovaForge`, description: entry.description, siteName: "RovaForge" },
  };
}

export default async function ArchitectureDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = entries[slug as Slug];
  if (!entry) notFound();
  const parent = entry.parent ? entries[entry.parent] : null;
  return (
    <main className="architecture-page architecture-detail-page">
      <header className="architecture-top"><Link href="/projects-architecture" className="architecture-back"><ArrowLeft size={16} /> PROJECT MAP</Link><span>PROJECTS / {entry.code}</span></header>
      <section className="architecture-detail-hero">
        <div className="kicker"><span className="kicker-mark" /> ROVAFORGE / PROJECT DIRECTORY</div>
        <span className="architecture-detail-code">{entry.code}</span>
        <h1>{entry.title.toUpperCase()}<br /><em>{entry.type.toUpperCase()}</em></h1>
        <p>{entry.description}</p>
        <div className="architecture-detail-actions"><Link href="/projects-architecture" className="architecture-outline-link"><Network size={15} /> VIEW FULL STRUCTURE</Link>{parent && <Link href={`/projects-architecture/${entry.parent}`} className="architecture-outline-link"><ArrowLeft size={15} /> PARENT: {parent.title.toUpperCase()}</Link>}</div>
      </section>
      {entry.children.length > 0 && <section className="architecture-detail-children"><div className="architecture-map-heading"><span>RELATED BRANCHES</span><span>{entry.children.length.toString().padStart(2, "0")} NODES</span></div><div className="architecture-detail-grid">{entry.children.map((child) => <Link className="architecture-node" href={`/projects-architecture/${child}`} key={child}><span className="architecture-node-code">SUB-SECTION</span><strong>{labels[child]}</strong><span className="architecture-node-detail">Explore this branch</span><span className="architecture-node-open">EXPLORE <ArrowUpRight size={13} /></span></Link>)}</div></section>}
      <footer className="architecture-footer"><span>ROVAFORGE (PRIVATE) LIMITED</span><span>ENGINEERING WHAT COMES NEXT</span></footer>
    </main>
  );
}
