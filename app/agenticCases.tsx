import Image from 'next/image';
import Link from 'next/link';
import type {ReactNode} from 'react';
import Reveal from './Reveal';

export type Fig={src:string;w:number;h:number;title:string;body:string};
export type Block={n:string;title:string;paras?:ReactNode[];items?:{b:string;h:string;p:ReactNode}[];ladder?:boolean};
export type Step={n:string;name:string;artifact:string;status:'FROM THE BUILD'|'FROM THE REPO'|'PLANNED'|'CONCEPT'};
export type AgenticCaseData={slug:string;title:string;rail:string;railNote:string;chips:string[];heroKicker:string;heroTitle:string;heroNote:ReactNode;links:{label:string;href:string}[];blocks:Block[];figures:Fig[];figHead:{p:string;h:string;body:ReactNode};steps:Step[];stepsIntro:ReactNode;footnote:string};

export default function AgenticCase({d}:{d:AgenticCaseData}){
return <main className="native-case-page"><aside className="native-case-rail"><Link href="/">Ayodhya Mohanthy</Link><div><p>{d.rail}</p><h1>{d.title}</h1><span>{d.railNote}</span><div>{d.chips.map(c=><i key={c}>{c}</i>)}</div></div><nav><a href="#story">Read the case ↓</a><Link href={`/work/process/${d.slug}`}>Process record ↗</Link>{d.links.map(l=>l.href.startsWith('/')?<Link key={l.href} href={l.href}>{l.label} ↗</Link>:<a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}</nav></aside><article className="native-case-story" id="story">
<header data-rv className="native-case-hero dense"><div><p>{d.heroKicker}</p><h2>{d.heroTitle}</h2><div className="native-impact-line"><span>Read this first</span><b>{d.heroNote}</b></div></div></header>
{d.blocks.map(bl=><section key={bl.n} className="native-story-block text-block" data-rv><div className="native-story-copy"><span>{bl.n}</span><h2>{bl.title}</h2>{bl.paras?.map((p,i)=><p key={i}>{p}</p>)}{bl.items&&<div className={bl.ladder?'autonomy-ladder':'agentic-facts'}>{bl.items.map(it=>bl.ladder?<article key={it.b}><b>{it.b}</b><div><h3>{it.h}</h3><p>{it.p}</p></div></article>:<article key={it.b}><b>{it.b}</b><span><strong>{it.h}.</strong> {it.p}</span></article>)}</div>}</div></section>)}
<section className="skipwait-evidence" data-rv><div><p>{d.figHead.p}</p><h2>{d.figHead.h}</h2><p>{d.figHead.body}</p></div>{d.figures.map(f=><figure key={f.src}><Image src={f.src} alt={f.title} width={f.w} height={f.h}/><figcaption><b>{f.title}</b> {f.body}</figcaption></figure>)}</section>
<section className="native-story-block text-block" data-rv><div className="native-story-copy"><span>STEP BY STEP</span><h2>Every step, with its artifact.</h2><p>{d.stepsIntro}</p><div className="agentic-steps">{d.steps.map(s=><article key={s.n}><b>{s.n}</b><div><h3>{s.name}</h3><p>{s.artifact}</p><em>{s.status}</em></div></article>)}</div></div></section>
<footer className="native-case-source"><Reveal/><p>{d.footnote}</p><Link href="/agentic-work">All agentic and AI-native work ↗</Link><Link href="/">Back to work ↑</Link></footer></article></main>;
}
