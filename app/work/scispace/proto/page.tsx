export const metadata={
  title:'Prototype moved - Ayodhya Mohanthy',
  description:'The interactive SciSpace prototype now lives inside the visual case study, section 08.',
};

export default function ProtoMoved(){
  return <main className="ss-story vz-page" style={{minHeight:'70vh',display:'grid',placeItems:'center',textAlign:'center'}}>
    <meta httpEquiv="refresh" content="0;url=/work/scispace/visual#proto"/>
    <div style={{padding:24}}>
      <p style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,letterSpacing:'.1em',color:'#8a897f',textTransform:'uppercase'}}>Moved</p>
      <h1 style={{fontSize:26,fontWeight:650,margin:'10px 0 14px'}}>The prototype lives in the case study now.</h1>
      <p><a href="/work/scispace/visual#proto" style={{textDecoration:'underline',textUnderlineOffset:'3px'}}>Open the SciSpace case, section 08 →</a></p>
    </div>
  </main>;
}
