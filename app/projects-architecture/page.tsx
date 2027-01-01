import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronRight, Layers3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Project Architecture | RovaForge",
  description: "Explore the high-level project architecture and development branches of RovaForge.",
  alternates: { canonical: "/projects-architecture" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
  openGraph: {
    type: "website",
    url: "https://rovaforge.com/projects-architecture",
    title: "RovaForge / Project Architecture",
    description: "An interactive map of RovaForge's project architecture.",
    siteName: "RovaForge",
  },
};

type NodeLinkProps = { href: string; code: string; title: string; detail: string; featured?: boolean };
function NodeLink({ href, code, title, detail, featured = false }: NodeLinkProps) {
  return (
    <Link href={href} className={`architecture-node${featured ? " architecture-node-featured" : ""}`}>
      <span className="architecture-node-code">{code}</span>
      <strong>{title}</strong>
      <span className="architecture-node-detail">{detail}</span>
      <span className="architecture-node-open">EXPLORE <ArrowUpRight size={13} /></span>
    </Link>
  );
}

export default function ProjectArchitecturePage() {
  return (
    <main className="architecture-page">
      <header className="architecture-top">
        <Link href="/" className="architecture-back"><ArrowLeft size={16} /> ROVAFORGE</Link>
        <span>PROJECTS / ARCHITECTURE</span>
      </header>

      <section className="architecture-intro">
        <div className="kicker"><span className="kicker-mark" /> ROVAFORGE / PROJECT ECOSYSTEM</div>
        <h1>BUILT AS A<br /><em>CONNECTED SYSTEM.</em></h1>
        <p>A high-level view of the project families and development paths within RovaForge. Select any node to explore its dedicated page.</p>
      </section>

      <section className="architecture-map-wrap architecture-svg-wrap" aria-label="Interactive RovaForge project hierarchy">
        <div className="architecture-map-heading">
          <span><Layers3 size={15} /> SYSTEM MAP</span>
          <span>SELECT A NODE TO EXPLORE <ArrowUpRight size={13} /></span>
        </div>
        <div className="architecture-svg-scroll">
          <svg className="architecture-svg architecture-svg-desktop" viewBox="0 0 1200 790" role="group" aria-label="RovaForge project hierarchy">
            <defs><marker id="arch-arrow-desktop" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="var(--red)"/></marker></defs>
            <g className="architecture-svg-edges">
              <path d="M600 130 V185"/>
              <path d="M200 185 H1000"/>
              <path markerEnd="url(#arch-arrow-desktop)" d="M200 185 V235"/>
              <path markerEnd="url(#arch-arrow-desktop)" d="M600 185 V235"/>
              <path markerEnd="url(#arch-arrow-desktop)" d="M1000 185 V235"/>
              <path d="M200 365 V415 H145 V460" markerEnd="url(#arch-arrow-desktop)"/>
              <path d="M200 415 H455 V460" markerEnd="url(#arch-arrow-desktop)"/>
              <path d="M455 590 V625 H320 V640" markerEnd="url(#arch-arrow-desktop)"/>
              <path d="M455 625 H590 V640" markerEnd="url(#arch-arrow-desktop)"/>
            </g>
            {[
              {x:440,y:20,w:320,h:110,slug:"rovaforge",code:"00 / ROOT",title:"RovaForge",detail:"Company project ecosystem",root:true},
              {x:70,y:245,w:260,h:120,slug:"Agri-Tech",code:"01 / DOMAIN",title:"Agri-Tech ",detail:"Agri Tech with advanced technology"},
              {x:470,y:245,w:260,h:120,slug:"water-rovers",code:"02 / DOMAIN",title:"Med-Tech",detail:"Improve Healthcare Systems"},
              {x:870,y:245,w:260,h:120,slug:"Security",code:"03 / DOMAIN",title:"Security",detail:"Security systems"},
              {x:15,y:470,w:260,h:120,slug:"crop-protection",code:"01.1 / BRANCH",title:"Crop Protection",detail:"Maximize the Return"},
              {x:325,y:470,w:260,h:120,slug:"helping",code:"01.2 / BRANCH",title:"Helping",detail:"Assistive and task-oriented robotics"},
              {x:190,y:650,w:260,h:120,slug:"Robotics",code:"01.2.1 / PLATFORM",title:"Robotics",detail:"Robotic platforms for Farms"},
              {x:460,y:650,w:260,h:120,slug:"Harvest-To-Product",code:"01.2.2 / PLATFORM",title:"Harvest To Product",detail:"Process beyond the Farm"}
            ].map(n=><a key={n.slug} href={`/projects-architecture/${n.slug}`} className={`architecture-svg-node${n.root?" is-root":""}`}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="10"/>
              <text className="architecture-svg-code" x={n.x+18} y={n.y+25}>{n.code}</text>
              <text className="architecture-svg-title" x={n.x+18} y={n.y+57}>{n.title}</text>
              <text className="architecture-svg-detail" x={n.x+18} y={n.y+82}>{n.detail}</text>
              <text className="architecture-svg-explore" x={n.x+18} y={n.y+n.h-12}>OPEN NODE ↗</text>
            </a>)}
          </svg>

          <div className="architecture-mobile-tree" aria-label="Expandable RovaForge project hierarchy">
            <div className="architecture-mobile-root">
              <span className="architecture-svg-code">00 / ROOT</span>
              <strong>RovaForge</strong>
              <small>Company project ecosystem</small>
            </div>
            <div className="architecture-mobile-branches">
              <details className="architecture-mobile-branch" open>
                <summary><span className="architecture-mobile-index">01 / DOMAIN</span><strong>Agri-Tech </strong><small>Agri Tech with advanced technology</small><span className="architecture-mobile-toggle">EXPAND <i/></span></summary>
                <div className="architecture-mobile-children">
                  <a href="/projects-architecture/crop-protection"><span>01.1 / BRANCH</span><strong>crop-protection</strong><small>Maximize the Return</small><b>OPEN NODE ↗</b></a>
                  <details className="architecture-mobile-subbranch" open>
                    <summary><span>01.2 / BRANCH</span><strong>Helping</strong><small>Assistive and task-oriented robotics</small><i/></summary>
                    <div className="architecture-mobile-leaves">
                      <a href="/projects-architecture/Robotics"><span>01.2.1 / PLATFORM</span><strong>Robotics</strong><b>OPEN ↗</b></a>
                      <a href="/projects-architecture/Harvest-To-Product"><span>01.2.2 / PLATFORM</span><strong>Harvest To Product</strong><b>OPEN ↗</b></a>
                    </div>
                  </details>
                </div>
              </details>
              <details className="architecture-mobile-branch">
                <summary><span className="architecture-mobile-index">02 / DOMAIN</span><strong>Med-Tech</strong><small>Improve Healthcare Systems</small><span className="architecture-mobile-toggle">EXPAND <i/></span></summary>
                <div className="architecture-mobile-children"><a href="/projects-architecture/water-rovers"><strong>Explore Med-Tech</strong><small>Open the water robotics project page.</small><b>OPEN NODE ↗</b></a></div>
              </details>
              <details className="architecture-mobile-branch">
                <summary><span className="architecture-mobile-index">03 / DOMAIN</span><strong>security</strong><small>security systems</small><span className="architecture-mobile-toggle">EXPAND <i/></span></summary>
                <div className="architecture-mobile-children"><a href="/projects-architecture/air-rovers"><strong>Explore security</strong><small>Open the aerial robotics project page.</small><b>OPEN NODE ↗</b></a></div>
              </details>
            </div>
          </div>
        </div>
        <div className="architecture-map-legend"><span><i /> CONNECTED PROJECT BRANCH</span><span>FULL STRUCTURE · ALL NODES VISIBLE</span></div>
      </section>

      <div className="architecture-bottom-note"><span>ROVAFORGE / INTERNAL PROJECT TAXONOMY</span><span>STRUCTURE MAY EVOLVE AS PROJECTS EXPAND <ChevronRight size={13} /></span></div>
      <footer className="architecture-footer"><span>ROVAFORGE (PRIVATE) LIMITED</span><span>ENGINEERING WHAT COMES NEXT</span></footer>
    </main>
  );
}
