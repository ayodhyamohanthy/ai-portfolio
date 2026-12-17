import Image from 'next/image';
import Link from 'next/link';
import { deepStudies } from './deepStudyData';
import './deep-studies.css';
export default function FeaturedStudies() {
  return <section className="selected-studies" id="cases" aria-labelledby="selected-title">
    <header><p className="ds-eyebrow">THREE PUBLISHED CASES</p><h2 id="selected-title">Three projects.<br /><i>Every decision, and what it cost.</i></h2><p>An acquired builder folded into a platform, a million-visitor site rebuilt around behavior, a B2B wizard cut down to what people finish. Original artifacts, and the limit of what each result proves.</p></header>
    <div className="selected-grid">{deepStudies.map(s => <Link className={`selected-card selected-${s.slug}`} href={`/work/${s.slug}`} key={s.slug}>
      <div className="selected-image"><Image src={`/cases/${s.slug}/${s.image}`} alt={`${s.sourceTitle}: original interface artifact`} width={1000} height={650} priority={s.number === '01'} sizes="(max-width: 760px) 100vw, 42vw" /><span>{s.number} / CASE STUDY</span></div>
      <div className="selected-copy"><p>{s.category}</p><h3>{s.title}</h3><span>{s.summary}</span>
        <div className="selected-stats">{s.results.slice(0, 3).map(r => <div key={r.label}><b>{r.value}</b><i>{r.label}</i></div>)}</div>
        <div className="selected-foot"><small>{s.signal}</small><b>Read the case <i>↗</i></b></div></div>
    </Link>)}</div>
    <p className="selected-note">Outcome figures are the ones reported in the published cases. Each case states what its numbers cannot support.</p>
  </section>;
}
