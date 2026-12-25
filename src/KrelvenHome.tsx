import * as React from "react"
const KREL_HERO="https://framerusercontent.com/images/tDntmUo9U9vwxEl2VH2ofWyhoU8.png"
const KREL_SINGLE_BOTTLE=KREL_HERO
const KREL_KIT="https://framerusercontent.com/images/ILdG97FNmQFaiYbztyDK6oGA.png"
const KREL_BOTTLE="https://framerusercontent.com/images/tDntmUo9U9vwxEl2VH2ofWyhoU8.png"
const KREL_CLOTH="https://framerusercontent.com/images/TDAp3jsduGNUNmXbnAQPTJoOb5M.png"
const KREL_CATALOG="https://eqyupmylqwyinuvqtpoh.supabase.co/functions/v1/krelven-catalog"
const KREL_PUBLIC_KEY="sb_publishable_4VxjWI9pcgQH3_NgZNrbbg_LbSiDJvq"
const KREL_ORIG_BRUSH="data:image/webp;base64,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"
const KREL_BRUSH=KREL_ORIG_BRUSH
const KREL_ORIG_CLOTH="https://framerusercontent.com/images/QTQPmcFqHkgu3bRdfiKwhDQWuA.webp"

export default function KrelvenHome({ style }) {
  const [scrolled, setScrolled] = React.useState(false)
  const [menu, setMenu] = React.useState(false)
  const [introVisible, setIntroVisible] = React.useState(true)
  const [introWord, setIntroWord] = React.useState(false)
  const [catalog,setCatalog] = React.useState(null)
  React.useEffect(()=>{fetch(KREL_CATALOG,{headers:{apikey:KREL_PUBLIC_KEY}}).then(r=>r.ok?r.json():null).then(setCatalog).catch(()=>{})},[])
  const kitPrice=Number(catalog?.products?.find(p=>p.sku==="KRELVEN-KIT")?.price_rupees ?? 599)
  const bottlePrice=Number(catalog?.products?.find(p=>p.sku==="KRELVEN-FOAM")?.price_rupees ?? 399)
  React.useEffect(() => { const a=window.setTimeout(()=>setIntroWord(true),1450); const b=window.setTimeout(()=>setIntroVisible(false),3600); return ()=>{window.clearTimeout(a);window.clearTimeout(b)} }, [])
  React.useEffect(() => {
    const nodes = document.querySelectorAll(".kv-section, .kv-card, .kv-stepCard, .kv-ticker")
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { nodes.forEach(node => node.classList.add("kv-in-view")); return }
    if (!("IntersectionObserver" in window)) { nodes.forEach(node => node.classList.add("kv-in-view")); return }
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("kv-in-view"); observer.unobserve(entry.target) } }) }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  const ink = "#f5f5f5"
  const gold = "#e11d2e"
  const link = { color: ink, textDecoration: "none" }
  const cta = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "17px 24px", background: "#d71920", color: "#fff", textDecoration: "none", fontSize: 11, fontWeight: 800, letterSpacing: ".16em", border: "1px solid #d71920", transition: "transform .25s ease, background .25s ease" }
  return <main style={{ ...style, width: "100%", overflow: "hidden", background: "#090909", color: ink, fontFamily: "Arial, sans-serif" }}>
    <style>{`
      @keyframes introK { 0% { opacity:0; transform:scale(.72); letter-spacing:-.18em } 55% { opacity:1; transform:scale(1.04); letter-spacing:-.12em } 78% { opacity:1; transform:scale(1); letter-spacing:-.12em } 100% { opacity:1; transform:scale(1); letter-spacing:-.12em } }
      @keyframes brandReveal { 0% { opacity:0; transform:translateY(18px) scale(.96); letter-spacing:.48em; filter:blur(3px) } 35% { opacity:0; filter:blur(2px) } 100% { opacity:1; transform:translateY(0) scale(1); letter-spacing:.2em; filter:blur(0) } }
      @keyframes taglineReveal { from { opacity:0; transform:translateY(8px); letter-spacing:.5em } to { opacity:1; transform:translateY(0); letter-spacing:.36em } }
      @keyframes introFade { to { opacity:0; visibility:hidden } }
      @keyframes rise { from { opacity:0; transform:translate3d(0,14px,0) } to { opacity:1; transform:translate3d(0,0,0) } }
      @keyframes float { 0%,100% { transform:translate3d(0,0,0) } 50% { transform:translate3d(0,-5px,0) } }
      @keyframes shine { 0% { transform:translateX(-140%) skewX(-18deg) } 100% { transform:translateX(240%) skewX(-18deg) } }
      @keyframes kitGlow { 0%,100% { box-shadow:0 24px 70px #0009,0 0 0 1px #ffffff10 } 50% { box-shadow:0 30px 90px #000b,0 0 42px #d7192026 } }
      @keyframes redSweep { 0% { transform:translateX(-130%) skewX(-22deg);opacity:0 } 15% { opacity:.65 } 55%,100% { transform:translateX(230%) skewX(-22deg);opacity:0 } }
      @keyframes orbitSlow { from { transform:rotate(0deg) scaleY(.55) } to { transform:rotate(360deg) scaleY(.55) } }
      @keyframes productFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes foamPulse{0%,100%{opacity:.45;transform:scale(.88)}50%{opacity:1;transform:scale(1.12)}}
@keyframes brushScrub{0%,100%{transform:translate(0,0) rotate(-16deg)}25%{transform:translate(9px,-4px) rotate(-9deg)}50%{transform:translate(-7px,3px) rotate(-20deg)}75%{transform:translate(6px,-2px) rotate(-11deg)}}
@keyframes wipeAcross{0%{transform:translateX(-34px) rotate(-8deg)}50%{transform:translateX(34px) rotate(2deg)}100%{transform:translateX(-34px) rotate(-8deg)}}
.kv-stepCard:nth-child(1) svg circle{animation:foamPulse 2.2s ease-in-out infinite;transform-origin:center}
.kv-stepCard:nth-child(2) svg g{animation:brushScrub 1.7s ease-in-out infinite;transform-origin:center}
.kv-stepCard:nth-child(3) svg path:nth-of-type(2){animation:wipeAcross 2.6s ease-in-out infinite}
.kv-card img{transition:transform .6s ease,filter .6s ease}
.kv-card:hover img{transform:scale(1.06);filter:brightness(1.08)}
@media(prefers-reduced-motion:reduce){.kv-stepCard svg *, .kv-card img{animation:none!important;transition:none!important}}
@keyframes clothFloat { 0%,100% { transform:translateY(0) rotate(0deg) } 50% { transform:translateY(-9px) rotate(-1deg) } }
      @keyframes redPulse { 0%,100% { box-shadow:0 0 0 0 #e11d2e00 } 50% { box-shadow:0 0 24px 2px #e11d2e40 } }
      .kv-heroVisual { animation:kitGlow 7s ease-in-out infinite; }
      .kv-heroVisual:after { content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 35%,#ffffff16 48%,transparent 60%);transform:translateX(-130%) skewX(-22deg);animation:redSweep 8s ease-in-out infinite; }
      .kv-heroVisual > div:first-child { animation:orbitSlow 38s linear infinite; }
      .kv-btn,.kv-section button { transition:transform .28s ease,box-shadow .28s ease,filter .28s ease; }
      .kv-btn:hover,.kv-section button:hover { transform:translateY(-3px) scale(1.015);box-shadow:0 12px 32px #d7192050;filter:brightness(1.12); }
      .kv-card,.kv-stepCard { transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .35s ease,box-shadow .35s ease; }
      .kv-card:hover,.kv-stepCard:hover { transform:translateY(-7px);border-color:#8e252b;box-shadow:0 18px 45px #0008,0 0 24px #d7192015; }
      .kv-ticker { animation:clothFloat 9s ease-in-out infinite; }
      @media(prefers-reduced-motion:reduce){.kv-heroVisual,.kv-heroVisual:after,.kv-heroVisual>div:first-child,.kv-ticker{animation:none!important}.kv-btn,.kv-section button,.kv-card,.kv-stepCard{transition:none!important}}

      @view-transition{navigation:auto}
@keyframes kvPageIn{from{opacity:0;transform:translateY(12px);filter:blur(3px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
@keyframes kvPageOut{to{opacity:0;transform:translateY(-8px)}}
::view-transition-old(root){animation:kvPageOut .22s ease both}
::view-transition-new(root){animation:kvPageIn .38s cubic-bezier(.22,1,.36,1) both}


      /* Premium scroll-linked motion: progressive enhancement for modern browsers */
      @keyframes kvScrollDepth {
        0% { opacity:.72; transform:translate3d(0,42px,0) scale(.975); filter:none }
        100% { opacity:1; transform:translate3d(0,0,0) scale(1); filter:blur(0) }
      }
      @keyframes kvCardDepth {
        0% { opacity:.78; transform:translate3d(0,30px,0) scale(.97) }
        100% { opacity:1; transform:translate3d(0,0,0) scale(1) }
      }
      @supports (animation-timeline:view()) {
        .kv-section.kv-in-view { animation:kvScrollDepth linear both; animation-timeline:view(); animation-range:entry 0% cover 32%; }
        .kv-card.kv-in-view,.kv-stepCard.kv-in-view { animation:kvCardDepth linear both; animation-timeline:view(); animation-range:entry 0% cover 28%; }
      }
      @media(prefers-reduced-motion:reduce) {
        .kv-section.kv-in-view,.kv-card.kv-in-view,.kv-stepCard.kv-in-view { animation:none!important; }
      }

      html { scroll-behavior:smooth }
      .kv-intro-mark { animation:introK 1.45s cubic-bezier(.22,1,.36,1) both; backface-visibility:hidden; transform:translateZ(0); will-change:transform,opacity }
      .kv-intro-word { animation:brandReveal 1.45s cubic-bezier(.22,1,.36,1) both; will-change:transform,opacity }
      .kv-intro-tagline { animation:taglineReveal 1s cubic-bezier(.22,1,.36,1) 1.5s both }
      .kv-reveal { animation:rise .9s cubic-bezier(.22,1,.36,1) both; will-change:transform,opacity }
      .kv-delay { animation-delay:.12s }
      .kv-delay2 { animation-delay:.2s }
      .kv-btn:hover { transform:translateY(-3px); background:#333!important }
      .kv-stickyBuy:hover { transform:translateY(-4px); background:#333!important }
      .kv-nav a:hover { opacity:.55 }
      .kv-navlinks a{transition:opacity .2s ease}.kv-mobileMenu{display:none;position:absolute;top:66px;left:0;right:0;z-index:19;background:#090909;border-bottom:1px solid #333;padding:18px 20px;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 14px;box-shadow:0 18px 35px rgba(0,0,0,.28)}.kv-mobileMenu a{color:#f5f5f5;text-decoration:none;font-size:10px;font-weight:800;letter-spacing:.14em;padding:8px 0;border-bottom:1px solid #252525}
      .kv-section, .kv-card, .kv-stepCard, .kv-ticker { opacity:0; transform:translate3d(0,34px,0); filter:blur(3px); transition:opacity .85s cubic-bezier(.22,1,.36,1), transform .85s cubic-bezier(.22,1,.36,1), filter .85s cubic-bezier(.22,1,.36,1); will-change:opacity,transform }
      .kv-section.kv-in-view, .kv-card.kv-in-view, .kv-stepCard.kv-in-view, .kv-ticker.kv-in-view { opacity:1; transform:translate3d(0,0,0); filter:blur(0) }
      .kv-grid3 .kv-card:nth-child(2), .kv-steps .kv-stepCard:nth-child(2) { transition-delay:.10s }
      .kv-grid3 .kv-card:nth-child(3), .kv-steps .kv-stepCard:nth-child(3) { transition-delay:.18s }
      .kv-steps .kv-stepCard:nth-child(4) { transition-delay:.24s }
      .kv-card { transition:transform .35s ease, box-shadow .35s ease }
      .kv-card:hover { transform:translateY(-7px); box-shadow:0 24px 60px rgba(0,0,0,.08) }
      @media(min-width:761px) and (max-width:1100px){.kv-hero{padding:78px 5%!important;gap:28px!important}.kv-heroVisual{min-height:390px!important}.kv-section{padding-left:5%!important;padding-right:5%!important}.kv-nav{padding:0 5%!important}} @media(max-width:760px) {
        .kv-navlinks { display:none!important }
        .kv-menuToggle{display:grid!important;place-items:center}.kv-mobileMenu{display:grid!important}
        .kv-menu { display:none!important }
        .kv-hero,.kv-story { grid-template-columns:1fr!important }
 .kv-productFeature{grid-template-columns:1fr!important}
 .kv-productFeature>div:first-child{min-height:290px!important}
 .kv-productFeature>div:nth-child(2){min-height:230px!important;padding:20px!important}
 .kv-productFacts{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
 .kv-productFacts article:last-child{grid-column:1/-1}
        .kv-hero { padding:90px 22px 56px!important }
        .kv-heroVisual { min-height:340px!important }
        .kv-section { padding:68px 22px!important }
        .kv-grid3 { grid-template-columns:1fr!important }
        .kv-steps { grid-template-columns:1fr 1fr!important }
        .kv-founderGrid { grid-template-columns:1fr!important }
        .kv-h1 { font-size:clamp(48px,14vw,76px)!important }
        .kv-nav { padding:0 22px!important }
        .kv-mobileMenu { display:grid!important }
        .kv-stickyBuy { right:12px!important; bottom:calc(12px + env(safe-area-inset-bottom))!important; padding:13px 15px!important; font-size:9px!important; }
        .kv-hero{grid-template-columns:1fr!important;gap:28px!important;padding:76px 20px 42px!important;min-height:auto!important;background:#090909!important}
        .kv-heroVisual{min-height:320px!important;width:100%!important}
        .kv-steps{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
        .kv-stepCard{padding:16px!important;min-height:205px!important}
        .kv-motionGrid{grid-template-columns:1fr!important}
        .kv-motionGrid article{min-height:260px!important;padding:18px!important}
        .kv-section{padding:64px 20px!important}
        .kv-story{padding:64px 20px!important;gap:28px!important}
        .kv-nav{height:66px!important;padding:0 18px!important}
        .kv-nav>a{font-size:18px!important}
        .kv-mobileMenu{padding:18px 22px!important}
        .kv-ticker{grid-template-columns:1fr!important;gap:0!important}
        .kv-ticker>div{padding:13px 6px!important;border-bottom:1px solid #252525}
        footer{padding-left:20px!important;padding-right:20px!important}
        .kv-grid3{gap:12px!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}
      }
      @media(max-width:420px){.kv-steps{grid-template-columns:repeat(2,minmax(0,1fr))!important}.kv-stepCard{padding:13px!important;min-height:190px!important}.kv-h1{font-size:clamp(43px,13vw,60px)!important}.kv-motionGrid article{min-height:245px!important}.kv-stickyBuy{gap:9px!important;padding:12px!important}} html{scroll-snap-type:y mandatory;scroll-behavior:smooth;scroll-padding-top:76px}.kv-hero,.kv-section{scroll-snap-align:start;scroll-snap-stop:always;min-height:calc(100svh - 76px);box-sizing:border-box;justify-content:center}.kv-ticker{scroll-snap-align:none}.kv-hero{align-content:center}.kv-section{display:flex;flex-direction:column;justify-content:center}.kv-story{display:grid!important;align-content:center}@media(max-width:760px){html{scroll-padding-top:66px}.kv-hero,.kv-section{min-height:calc(100svh - 66px);padding-top:30px!important;padding-bottom:30px!important}.kv-story{min-height:calc(100svh - 66px);padding-top:28px!important;padding-bottom:28px!important}.kv-ticker{scroll-snap-align:none}}@media(min-width:1101px){.kv-hero{min-height:calc(100svh - 76px);max-height:none;box-sizing:border-box;align-content:center;padding-top:70px!important;padding-bottom:70px!important}.kv-section{min-height:calc(100svh - 76px);height:auto;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;padding-top:48px!important;padding-bottom:48px!important}.kv-story{display:grid!important;align-content:center;padding-top:55px!important;padding-bottom:55px!important}.kv-section h2{line-height:1.08!important}.kv-section p{font-size:15px;line-height:1.75}.kv-card,.kv-stepCard{min-height:180px}.kv-ticker{padding-top:12px!important;padding-bottom:12px!important}}  .kv-btn:focus-visible,.kv-nav a:focus-visible,.kv-stickyBuy:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid #e11d2e;outline-offset:4px}.kv-motionGrid article{isolation:isolate}.kv-motionGrid article:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 25%,rgba(255,255,255,.055) 48%,transparent 68%);transform:translateX(-130%);transition:transform .9s cubic-bezier(.2,.8,.2,1)}.kv-motionGrid article:hover:after{transform:translateX(130%)}.kv-section details[open] summary{color:#fff}.kv-section details summary::marker{color:#e11d2e} @media(min-width:1101px){html{scroll-snap-type:none!important;scroll-padding-top:76px}.kv-hero,.kv-section{scroll-snap-align:none!important;scroll-snap-stop:normal!important;min-height:0!important;height:auto!important;max-height:none!important;box-sizing:border-box}.kv-hero{min-height:640px!important;align-content:center;justify-content:initial;padding:88px 8%!important}.kv-section{display:flex;flex-direction:column;justify-content:flex-start;padding:76px 8%!important}.kv-story{display:grid!important;align-content:center;padding:82px 8%!important}.kv-card,.kv-stepCard{min-height:220px!important}.kv-ticker{padding-top:18px!important;padding-bottom:18px!important}}@media(prefers-reduced-motion:reduce) { *,*:before,*:after { animation:none!important;transition:none!important;scroll-behavior:auto!important } }
    `}</style>
    {introVisible && <div aria-label="KRELVEN brand intro" style={{position:"fixed",inset:0,zIndex:1000,background:"#050505",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",animation:"introFade .5s ease 3.1s forwards",willChange:"opacity"}}><div className="kv-intro-mark" style={{fontSize:"clamp(150px,35vw,280px)",fontWeight:900,letterSpacing:"-.12em",lineHeight:.85}}>K</div><div className="kv-intro-word" style={{opacity:introWord?1:0,textAlign:"center",marginTop:26}}><div style={{fontSize:"clamp(34px,8vw,68px)",fontWeight:900,letterSpacing:".2em"}}>KRELVEN</div><div className="kv-intro-tagline" style={{fontSize:"clamp(14px,3.2vw,19px)",marginTop:14,color:"#c9c9c9",letterSpacing:".12em",lineHeight:1.8,textAlign:"center",maxWidth:"88vw"}}>CARE IS A LUXURY.<br/>NOT EVERYONE UNDERSTANDS IT.</div></div></div>}
    <a className="kv-stickyBuy" href="#product" aria-label={"Explore KRELVEN kit for ₹"+kitPrice} style={{position:"fixed",right:24,bottom:22,zIndex:30,display:"inline-flex",alignItems:"center",gap:18,background:"#d71920",color:"#fff",padding:"16px 21px",textDecoration:"none",fontSize:10,fontWeight:900,letterSpacing:".14em",boxShadow:"0 12px 35px rgba(0,0,0,.2)",border:"1px solid #444",transition:"transform .25s ease"}}><span>SHOP THE KIT</span><span style={{fontSize:14}}>₹{kitPrice} ↗</span></a>
    <div role="note" aria-label="Free delivery offer" style={{width:"100%",boxSizing:"border-box",padding:"11px 18px",display:"flex",justifyContent:"center",alignItems:"center",gap:10,flexWrap:"wrap",background:"#d71920",color:"#fff",textAlign:"center",fontSize:10,fontWeight:900,letterSpacing:".15em",lineHeight:1.5}}><span>{catalog?.offer?.active ? "FREE SHIPPING" : "STANDARD SHIPPING"}</span><span style={{opacity:.72}}>·</span><span>ON ELIGIBLE ORDERS</span><span style={{opacity:.72}}>·</span><span>{catalog?.offer?.active ? "FIRST 50 · "+catalog.offer.remaining+" LEFT" : "₹90 SHIPPING AFTER OFFER"}</span></div>
    <header className="kv-nav" style={{ position:"sticky", top:0, zIndex:20, height:76, padding:"0 7%", display:"flex", alignItems:"center", justifyContent:"space-between", background:scrolled?"rgba(10,10,10,.97)":"rgba(9,9,9,.94)", color:scrolled?"#fff":"#f5f5f5", borderBottom:scrolled?"1px solid #292929":"1px solid rgba(0,0,0,.06)", backdropFilter:"blur(16px)", transition:"background-color .28s ease, color .28s ease, border-color .28s ease" }}>
      <a href="/" style={{ color:"inherit", textDecoration:"none", fontSize:22, fontWeight:900, letterSpacing:".2em" }}>KRELVEN</a>
      <nav className="kv-navlinks" aria-label="Main navigation" style={{display:"flex",alignItems:"center",gap:26}}>
        <a href="/shop" style={{color:"inherit",textDecoration:"none",fontSize:10,fontWeight:800,letterSpacing:".13em"}}>SHOP</a>
        <a href="/about" style={{color:"inherit",textDecoration:"none",fontSize:10,fontWeight:800,letterSpacing:".13em"}}>ABOUT</a>
        <a href="/contact" style={{color:"inherit",textDecoration:"none",fontSize:10,fontWeight:800,letterSpacing:".13em"}}>CONTACT</a>
      </nav>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <a href="/cart" aria-label="Open cart" style={{color:"inherit",textDecoration:"none",fontSize:10,fontWeight:900,letterSpacing:".12em",border:"1px solid #555",padding:"11px 13px"}}>CART ↗</a>
        <button className="kv-menuToggle" type="button" onClick={()=>setMenu(v=>!v)} aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu} style={{display:"none",width:40,height:40,border:"1px solid #555",background:"transparent",color:"#fff",fontSize:20,cursor:"pointer"}}>{menu?"×":"☰"}</button>
      </div>
      {menu && <nav className="kv-mobileMenu" aria-label="Mobile navigation">
        <a onClick={()=>setMenu(false)} href="/shop">SHOP</a>
        <a onClick={()=>setMenu(false)} href="/about">ABOUT</a>
        <a onClick={()=>setMenu(false)} href="/faq">FAQ</a>
        <a onClick={()=>setMenu(false)} href="/track-order">TRACK ORDER</a>
        <a onClick={()=>setMenu(false)} href="/contact">CONTACT</a>
        <a onClick={()=>setMenu(false)} href="/cart">CART</a>
      </nav>}
    </header>
    
    <section className="kv-hero" style={{position:"relative",padding:"112px 8% 96px",minHeight:690,display:"grid",gridTemplateColumns:"1fr 1.05fr",gap:42,alignItems:"center",background:"radial-gradient(ellipse at 78% 48%,#292929 0%,#111 38%,#070707 76%)",isolation:"isolate"}}>
      <div style={{position:"absolute",inset:0,zIndex:-1,background:"linear-gradient(90deg,#080808 0%,rgba(8,8,8,.92) 42%,rgba(8,8,8,.08) 100%)"}}/>
      <div className="kv-reveal" style={{position:"relative",zIndex:2,maxWidth:590}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:10,border:"1px solid #4a2024",background:"#160d0e",padding:"10px 13px",fontSize:9,fontWeight:900,letterSpacing:".22em",color:"#ff5966"}}><span style={{width:6,height:6,borderRadius:"50%",background:"#e11d2e",boxShadow:"0 0 14px #e11d2e"}}/> THE ART OF SNEAKER CARE</div>
        <h1 className="kv-h1" style={{fontSize:"clamp(58px,7.5vw,104px)",lineHeight:.88,letterSpacing:"-.085em",fontWeight:900,margin:"28px 0 24px"}}>Care for<br/><span style={{color:"#e11d2e"}}>what moves</span><br/>you.</h1>
        <p style={{maxWidth:420,fontSize:15,lineHeight:1.9,color:"#bdbdbd",margin:0}}>A premium three-piece care ritual for the sneakers you wear every day. Keep your pairs looking cared for, one simple routine at a time.</p>
        <div style={{display:"inline-block",marginTop:24,marginBottom:2,padding:"14px 18px",background:"linear-gradient(135deg,#a90f1b 0%,#710b13 100%)",borderLeft:"3px solid #ff5966",boxShadow:"0 10px 30px rgba(190,18,34,.28)",fontSize:12,lineHeight:1.9,fontWeight:900,letterSpacing:".18em",color:"#ffffff",textTransform:"uppercase"}}>CARE IS A LUXURY.<br/><span style={{display:"inline-block",marginTop:2,color:"#ffe2e4",fontSize:9,fontWeight:700,letterSpacing:".13em"}}>NOT EVERYONE UNDERSTANDS IT.</span></div>
        <div style={{display:"flex",alignItems:"center",gap:14,flexWrap:"wrap",marginTop:32}}><a className="kv-btn" href="#product" style={{...cta,padding:"18px 25px",boxShadow:"0 12px 34px #d7192038"}}>DISCOVER THE KIT <span>↗</span></a><a href="#inside" style={{...link,fontSize:10,fontWeight:800,letterSpacing:".14em",padding:"16px 5px"}}>WHAT'S INSIDE ↓</a></div>
        <div style={{display:"flex",alignItems:"center",gap:18,marginTop:38,paddingTop:20,borderTop:"1px solid #333",maxWidth:390}}>
          <div><b style={{fontSize:23,letterSpacing:"-.04em"}}>₹{kitPrice}</b><div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginTop:5}}><span style={{fontSize:8,color:"#999",letterSpacing:".14em"}}>INTRODUCTORY KIT PRICE</span><span style={{fontSize:8,color:"#ff6974",fontWeight:900,letterSpacing:".09em"}}>{catalog?.offer?.active ? "· FREE SHIPPING · FIRST 50 · "+catalog.offer.remaining+" LEFT" : "· SHIPPING ₹90 · REGULAR PRICE"}</span></div></div>
          <div style={{height:34,width:1,background:"#444"}}/>
          <div style={{fontSize:9,lineHeight:1.6,color:"#aaa",letterSpacing:".08em"}}>FIRST 50 ELIGIBLE<br/>KIT ORDERS</div>
        </div>
      </div>
      <div className="kv-heroVisual kv-reveal kv-delay2" style={{position:"relative",minHeight:520,display:"grid",placeItems:"center",overflow:"hidden",background:"radial-gradient(ellipse at 50% 46%,#414141 0%,#202020 42%,#101010 76%)",border:"1px solid #424242",boxShadow:"0 35px 90px #0009"}}>
        <img src={KREL_HERO} alt="KRELVEN full sneaker care kit: foam cleaner, wooden brush and dark grey microfiber cloth" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain",objectPosition:"center",padding:0,boxSizing:"border-box",zIndex:1}}/><div style={{position:"absolute",inset:0,zIndex:2,pointerEvents:"none",background:"linear-gradient(0deg,#05050566,transparent 45%)"}}/><div style={{position:"absolute",left:22,bottom:18,zIndex:3,fontSize:9,letterSpacing:".2em",color:"#fff",textShadow:"0 2px 12px #000"}}>KRELVEN / COMPLETE THREE-PIECE KIT</div>
      </div>
    </section>
    <section className="kv-ticker" style={{padding:"20px 8%",background:"#111",color:"#fff",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,textAlign:"center"}}>
      {["A SIMPLE ROUTINE","THOUGHTFUL ESSENTIALS","MADE FOR EVERYDAY SHOES"].map((t,i)=><div key={t} style={{padding:"20px 8px",fontSize:10,letterSpacing:".16em",color:"#ddd"}}><span style={{color:gold,marginRight:9}}>0{i+1}</span>{t}</div>)}
    </section>

    <section id="product" className="kv-section" style={{padding:"100px 8%",background:"#101010"}}>
      <div style={{textAlign:"center",maxWidth:760,margin:"0 auto 42px"}}><div style={{fontSize:10,letterSpacing:".22em",fontWeight:800,color:"#e11d2e"}}>MEET YOUR EVERYDAY CARE KIT</div><h2 style={{fontSize:"clamp(38px,5vw,60px)",letterSpacing:"-.06em",lineHeight:1.02,margin:"16px 0"}}>The KRELVEN Sneaker Cleaning Kit.</h2><p style={{color:"#aaa",fontSize:14,lineHeight:1.8}}>Three essentials, thoughtfully brought together for your regular sneaker-care routine.</p></div>
      <div className="kv-productFeature" style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,1fr)",gap:20,alignItems:"stretch",maxWidth:1100,margin:"0 auto"}}>
        <div style={{position:"relative",minHeight:390,overflow:"hidden",background:"#111",border:"1px solid #393939"}}><img src={KREL_KIT} alt="KRELVEN cleaner bottle, wooden brush and charcoal microfiber cloth together" style={{width:"100%",height:"100%",minHeight:390,objectFit:"contain",objectPosition:"center",display:"block",padding:18,boxSizing:"border-box"}}/><div style={{position:"absolute",inset:0,pointerEvents:"none",background:"linear-gradient(0deg,#08080888,transparent 42%)"}}/><span style={{position:"absolute",bottom:18,left:18,fontSize:9,letterSpacing:".2em",fontWeight:800}}>KRELVEN / DROP 001</span></div>
        <div style={{minHeight:390,display:"grid",placeItems:"center",padding:24,background:"linear-gradient(145deg,#1b1b1b,#101010)",border:"1px solid #333"}}><div style={{maxWidth:340,width:"100%",textAlign:"center"}}><div style={{fontSize:10,letterSpacing:".2em",fontWeight:800,color:"#e11d2e",marginBottom:16}}>THE COMPLETE THREE-PIECE KIT</div><div style={{fontSize:"clamp(34px,4vw,52px)",fontWeight:800,letterSpacing:"-.06em",marginBottom:12}}>₹{kitPrice}</div><p style={{color:"#aaa",fontSize:13,lineHeight:1.7,marginBottom:24}}>Your everyday sneaker-care essentials, together in one kit.</p><a className="kv-btn" href="/product/krelven-sneaker-cleaning-kit" style={{...cta,background:"#d71920",borderColor:"#d71920",minWidth:220,display:"inline-flex",justifyContent:"center"}}>BUY NOW — ₹{kitPrice} ↗</a></div></div>
      </div>
      <div className="kv-productFacts" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,maxWidth:1100,margin:"16px auto 0"}}>{[["FOAM CLEANER","KRELVEN foam cleaner for everyday surface dirt."],["WOODEN BRUSH","A wooden rectangular brush for controlled cleaning."],["MICROFIBER CLOTH","A dark grey microfiber cloth to wipe away residue."]].map(([t,d])=><article key={t} style={{background:"#171717",border:"1px solid #333",padding:18}}><b style={{fontSize:12,letterSpacing:".06em"}}>{t}</b><p style={{fontSize:12,color:"#aaa",lineHeight:1.65}}>{d}</p></article>)}</div>
      
      <div style={{maxWidth:1100,margin:"28px auto 0",display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,1.4fr)",gap:22,alignItems:"center",background:"linear-gradient(120deg,#1b1b1b,#101010)",border:"1px solid #4a292c",padding:"clamp(22px,4vw,38px)"}}>
        <div style={{display:"grid",placeItems:"center",minHeight:260,background:"transparent",border:"0",overflow:"hidden"}}>
          <img src={KREL_SINGLE_BOTTLE} alt="KRELVEN foam cleaner bottle" style={{width:"100%",height:280,objectFit:"contain",objectPosition:"center",filter:"drop-shadow(0 18px 24px #0009)",animation:"productFloat 5s ease-in-out infinite"}}/>
        </div>
        <div>
          <div style={{fontSize:10,color:"#ff6974",letterSpacing:".2em",fontWeight:900}}>JUST THE CLEANER / SINGLE BOTTLE</div>
          <h3 style={{fontSize:"clamp(27px,4vw,40px)",lineHeight:1.05,letterSpacing:"-.05em",margin:"12px 0"}}>Only need the foam?</h3>
          <p style={{fontSize:13,lineHeight:1.75,color:"#aaa",margin:"0 0 14px"}}>Get the KRELVEN foam cleaner bottle on its own. This offer is for the bottle only — brush and microfiber cloth are not included.</p>
          <div style={{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap",marginBottom:12}}><b style={{fontSize:42}}>₹{bottlePrice}</b>{bottlePrice<499 && <del style={{fontSize:16,color:"#888"}}>₹499</del>}<span style={{fontSize:9,color:"#ff6974",letterSpacing:".12em",fontWeight:900}}>{catalog?.offer?.active ? "INTRODUCTORY OFFER" : "REGULAR PRICE"}</span></div>
          <div style={{fontSize:10,color:"#eee",letterSpacing:".1em",border:"1px solid #554044",padding:11,marginBottom:15}}>ONLY FOR THE FIRST 50 ELIGIBLE CUSTOMERS</div>
          <button type="button" onClick={()=>{try{const c=JSON.parse(localStorage.getItem("krelven_cart_items")||"{}");c["KRELVEN-FOAM"]=Math.min(5,(Number(c["KRELVEN-FOAM"])||0)+1);localStorage.setItem("krelven_cart_items",JSON.stringify(c));localStorage.removeItem("krelven_cart_qty")}catch{}window.location.href="/cart"}} style={{display:"inline-flex",alignItems:"center",justifyContent:"center",background:"#d71920",color:"#fff",textDecoration:"none",padding:"15px 20px",fontSize:10,fontWeight:900,letterSpacing:".13em",border:0,cursor:"pointer"}}>ADD BOTTLE TO CART — ₹{bottlePrice} ↗</button>
        </div>
      </div>
    </section>
    <section className="kv-section" style={{padding:"28px 8% 78px",background:"#101010"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}><div style={{fontSize:10,letterSpacing:".2em",color:"#e11d2e",fontWeight:800}}>REAL PRODUCT DETAILS</div><h3 style={{fontSize:"clamp(26px,4vw,38px)",margin:"10px 0 22px",letterSpacing:"-.04em"}}>Every essential. One complete kit.</h3>
      <div className="kv-motionGrid" style={{display:"grid",gridTemplateColumns:"1.2fr 1fr 1fr",gap:12}}>
        <article style={{background:"#181818",border:"1px solid #333",overflow:"hidden"}}><img src={KREL_BRUSH} alt="KRELVEN wooden sneaker brush with branded black and red label" style={{width:"100%",height:300,objectFit:"cover"}}/><div style={{padding:14,fontSize:10,letterSpacing:".14em",fontWeight:800}}>WOODEN SNEAKER BRUSH</div></article>
        <article style={{background:"#181818",border:"1px solid #333",overflow:"hidden"}}><img src={KREL_CLOTH} alt="Folded dark charcoal grey microfiber cloth" style={{width:"100%",height:300,objectFit:"cover"}}/><div style={{padding:14,fontSize:10,letterSpacing:".14em",fontWeight:800}}>DARK-GREY MICROFIBER</div></article>
        <article style={{background:"#181818",border:"1px solid #333",overflow:"hidden"}}><div style={{height:300,display:"grid",placeItems:"center",background:"transparent",overflow:"hidden"}}><img src={KREL_SINGLE_BOTTLE} alt="KRELVEN foam cleaner bottle" style={{width:"100%",height:"100%",objectFit:"contain",objectPosition:"center",padding:12,boxSizing:"border-box"}}/></div><div style={{padding:14,fontSize:10,letterSpacing:".14em",fontWeight:800}}>KRELVEN FOAM CLEANER BOTTLE</div></article>
      </div></div>
    </section>

    <section id="inside" className="kv-section" style={{padding:"104px 8%",background:"linear-gradient(180deg,#0b0b0b,#111)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:28,flexWrap:"wrap",maxWidth:1120,width:"100%",margin:"0 auto 48px"}}>
        <div><div style={{fontSize:10,letterSpacing:".24em",fontWeight:900,color:"#e11d2e"}}>INSIDE THE KRELVEN KIT / 03 ESSENTIALS</div><h2 style={{fontSize:"clamp(42px,5.4vw,68px)",letterSpacing:"-.07em",lineHeight:.98,margin:"18px 0 0"}}>What's inside<br/>the kit<span style={{color:"#e11d2e"}}>?</span></h2></div>
        <p style={{maxWidth:350,color:"#aaa",fontSize:14,lineHeight:1.85,margin:0}}>Three carefully chosen essentials. Everything has a purpose, and every piece has a place in your sneaker-care routine.</p>
      </div>
      <div className="kv-grid3" style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:16,maxWidth:1120,margin:"0 auto"}}>
        {[[ "01","KRELVEN FOAM CLEANER","A foaming cleaner to help lift everyday surface dirt.","bottle"],["02","PREMIUM WOODEN BRUSH","A wooden rectangular brush for controlled, gentle cleaning.","brush"],["03","DARK GREY MICROFIBER CLOTH","A soft cloth for wiping away residue after cleaning.","cloth"]].map(([n,t,d,type])=><article className="kv-card" key={n} style={{position:"relative",overflow:"hidden",background:"linear-gradient(145deg,#202020,#101010)",padding:22,border:"1px solid #393939",minHeight:340,display:"flex",flexDirection:"column"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:9,letterSpacing:".18em",color:"#e11d2e"}}><span>ESSENTIAL / {n}</span><span style={{color:"#777"}}>KRELVEN</span></div>
             <div style={{height:190,margin:"20px 0",display:"grid",placeItems:"center",overflow:"hidden",background:"transparent",border:"0"}}>{type==="bottle"?<div role="img" aria-label="KRELVEN foam cleaner bottle only" style={{width:"100%",height:"100%",backgroundImage:`url(${KREL_BOTTLE})`,backgroundRepeat:"no-repeat",backgroundSize:"150% 100%",backgroundPosition:"0% center",animation:"productFloat 5s ease-in-out infinite"}}/>:<img src={type==="brush"?KREL_BRUSH:KREL_CLOTH} alt={t} style={{width:"100%",height:"100%",maxWidth:"100%",objectFit:"contain",objectPosition:"center",padding:10,boxSizing:"border-box",animation:"productFloat 5s ease-in-out infinite"}}/>}</div>
            {type==="cloth"&&<div style={{position:"relative",width:160,height:112,background:"linear-gradient(145deg,#666,#343434 65%,#242424)",border:"1px solid #888",transform:"rotate(-8deg)",boxShadow:"10px 18px 18px #0009"}}><div style={{position:"absolute",inset:9,border:"1px solid #ffffff2b"}}/><div style={{position:"absolute",left:0,right:0,top:"48%",height:1,background:"#ffffff20"}}/></div>}
          <div style={{marginTop:"auto",borderTop:"1px solid #3a3a3a",paddingTop:18}}><h3 style={{fontSize:14,letterSpacing:".07em",margin:"0 0 10px"}}>{t}</h3><p style={{fontSize:12,lineHeight:1.75,color:"#aaa",margin:0}}>{d}</p></div>
        </article>)}
      </div>
      <div style={{display:"flex",justifyContent:"center",marginTop:42}}><a href="#product" className="kv-btn" style={cta}>GET YOUR KRELVEN KIT — ₹{kitPrice} ↗</a></div>
    </section>
    <section className="kv-section" style={{padding:"95px 8%",background:"#101010",color:"#fff"}}>
      <div style={{maxWidth:780,margin:"0 auto",textAlign:"center"}}><div style={{fontSize:10,letterSpacing:".22em",color:gold,fontWeight:800}}>THE KRELVEN ROUTINE</div><h2 style={{fontSize:"clamp(38px,5vw,58px)",letterSpacing:"-.06em",lineHeight:1.05}}>Four simple steps.<br/>A little more care.</h2></div>
      <div className="kv-steps" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginTop:50}}>
        {[["01","APPLY FOAM","Evenly apply the cleaner to the shoe surface."],["02","BRUSH GENTLY","Work over the surface with the wooden brush."],["03","WIPE CLEAN","Lift away residue with the microfiber cloth."],["04","LET IT DRY","Allow the shoe to air-dry before wearing."]].map(([n,t,d],i)=><article className="kv-stepCard" key={n} style={{border:"1px solid #343434",background:"linear-gradient(145deg,#1d1d1d,#090909)",padding:18,minHeight:285,position:"relative",overflow:"hidden"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:10,color:gold,letterSpacing:".18em"}}>PROCESS / {n}</span><span style={{fontSize:10,color:"#777",letterSpacing:".12em"}}>STEP 0{i+1}</span></div>
          <div style={{height:145,margin:"14px 0 12px",display:"grid",placeItems:"center",background:"radial-gradient(ellipse at center,#343434,#171717 70%)",border:"1px solid #383838",overflow:"hidden"}}>
            <svg viewBox="0 0 240 130" width="100%" height="100%" role="img" aria-label={t}>
              <path d="M35 88 Q58 78 76 49 Q88 35 107 51 L137 75 Q153 86 190 87 Q207 88 211 101 L207 111 L39 111 Q25 105 35 88Z" fill="#d9d8d3" stroke="#888" strokeWidth="2"/>
              <path d="M43 100 Q112 105 205 100" fill="none" stroke="#777" strokeWidth="3"/>
              <path d="M87 62 L112 82 M101 56 L127 77 M115 63 L139 82" stroke="#777" strokeWidth="2" strokeLinecap="round"/>
              {i===0&&<><rect x="18" y="17" width="28" height="43" rx="6" fill="#151515" stroke="#aaa"/><rect x="25" y="10" width="14" height="9" rx="2" fill="#aaa"/><path d="M48 42 Q72 35 87 52" fill="none" stroke="#e11d2e" strokeWidth="3" strokeDasharray="3 5"/><circle cx="84" cy="52" r="5" fill="#e11d2e"/><circle cx="99" cy="43" r="3" fill="#e11d2e"/></>}
              {i===1&&<><g transform="rotate(-24 150 40)"><rect x="127" y="18" width="72" height="22" rx="5" fill="#b78352" stroke="#e0b98d" strokeWidth="2"/><path d="M133 40 L194 40 L188 57 L139 57Z" fill="#d8c1a7"/><path d="M143 43 L143 55 M151 43 L151 55 M159 43 L159 55 M167 43 L167 55 M175 43 L175 55 M183 43 L183 55" stroke="#70513a" strokeWidth="2"/></g><path d="M139 70 L165 83" stroke="#e11d2e" strokeWidth="3" strokeLinecap="round"/></>}
              {i===2&&<><path d="M153 25 Q183 13 208 34 L190 72 Q163 82 139 62Z" fill="#555" stroke="#aaa" strokeWidth="2"/><path d="M151 33 L194 52 M146 43 L188 63 M159 27 L201 46" stroke="#888" strokeWidth="2"/><path d="M139 68 L166 83" stroke="#e11d2e" strokeWidth="3" strokeLinecap="round"/></>}
              {i===3&&<><path d="M40 25 Q120 2 201 25" fill="none" stroke="#e11d2e" strokeWidth="2" strokeDasharray="4 6"/><path d="M65 17 L65 8 M120 13 L120 3 M175 17 L175 8" stroke="#ddd" strokeWidth="2" strokeLinecap="round"/><circle cx="120" cy="25" r="4" fill="#e11d2e"/></>}
            </svg>
          </div>
          <h3 style={{fontSize:14,letterSpacing:".1em",margin:"0 0 8px"}}>{t}</h3><p style={{fontSize:12,lineHeight:1.65,color:"#999",margin:0}}>{d}</p>
        </article>)}
      </div>
      <p style={{fontSize:11,color:"#999",textAlign:"center",marginTop:36}}>Always follow the product label and test on a small, inconspicuous area first.</p>
    </section>
    <section id="kv-motion-showcase" className="kv-section" style={{padding:"96px 8%",background:"#090909",display:"none"}}>
      <div style={{maxWidth:760,margin:"0 auto 46px",textAlign:"center"}}><div style={{fontSize:10,letterSpacing:".22em",fontWeight:800,color:"#e11d2e"}}>KRELVEN IN MOTION</div><h2 style={{fontSize:"clamp(38px,5vw,60px)",letterSpacing:"-.06em",lineHeight:1.02,margin:"18px 0"}}>Care, shown in four moments.</h2><p style={{color:"#aaa",fontSize:14,lineHeight:1.8}}>A closer look at the everyday sneaker-care ritual. One unbranded sneaker, four simple scenes.</p></div>
      <div className="kv-motionGrid" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:16}}>
        <article className="kv-card" style={{position:"relative",minHeight:290,overflow:"hidden",background:"radial-gradient(circle at 50% 40%,#303030,#101010 72%)",border:"1px solid #333",padding:24}}><div style={{position:"absolute",width:180,height:180,borderRadius:"50%",border:"1px solid #d7192055",left:"calc(50% - 90px)",top:45,animation:"float 6s ease-in-out infinite"}}/><div style={{position:"absolute",left:"calc(50% - 90px)",top:115,width:180,height:70,background:"linear-gradient(155deg,#f0eee9,#aaa9a5 72%,#777)",borderRadius:"55% 35% 22% 18%",clipPath:"polygon(0 60%,12% 30%,35% 20%,53% 0,75% 15%,89% 42%,100% 58%,97% 88%,10% 100%)",filter:"drop-shadow(0 20px 16px #0009)",animation:"float 5s ease-in-out infinite"}}/><div style={{position:"absolute",left:22,bottom:22}}><div style={{fontSize:9,color:"#e11d2e",letterSpacing:".18em"}}>01 / THE REVEAL</div><h3 style={{margin:"8px 0 0",fontSize:18}}>A fresh perspective</h3></div></article>
        <article className="kv-card" style={{position:"relative",minHeight:290,overflow:"hidden",background:"radial-gradient(circle at 50% 40%,#303030,#101010 72%)",border:"1px solid #333",padding:24}}><div style={{position:"absolute",left:"calc(50% - 90px)",top:90,width:180,height:70,background:"linear-gradient(155deg,#eee,#aaa 72%,#777)",borderRadius:"55% 35% 22% 18%",clipPath:"polygon(0 60%,12% 30%,35% 20%,53% 0,75% 15%,89% 42%,100% 58%,97% 88%,10% 100%)",animation:"float 5s ease-in-out infinite"}}/><div style={{position:"absolute",left:"calc(50% - 55px)",top:175,width:120,height:30,borderRadius:6,background:"linear-gradient(90deg,#68452c,#d2a476,#8b5b37)",transform:"rotate(-16deg)",animation:"float 3.5s ease-in-out infinite"}}/><div style={{position:"absolute",left:22,bottom:22}}><div style={{fontSize:9,color:"#e11d2e",letterSpacing:".18em"}}>02 / THE CLEAN</div><h3 style={{margin:"8px 0 0",fontSize:18}}>Gentle, considered care</h3></div></article>
        <article className="kv-card" style={{position:"relative",minHeight:290,overflow:"hidden",background:"radial-gradient(circle at 50% 40%,#303030,#101010 72%)",border:"1px solid #333",padding:24}}><div style={{position:"absolute",left:"calc(50% - 90px)",top:90,width:180,height:70,background:"linear-gradient(155deg,#fff,#e5e3df 72%,#aaa)",borderRadius:"55% 35% 22% 18%",clipPath:"polygon(0 60%,12% 30%,35% 20%,53% 0,75% 15%,89% 42%,100% 58%,97% 88%,10% 100%)",animation:"float 5s ease-in-out infinite"}}/><div style={{position:"absolute",left:"calc(50% - 68px)",top:170,width:136,height:76,background:"repeating-linear-gradient(0deg,#454545,#454545 2px,#5a5a5a 3px,#5a5a5a 5px)",border:"1px solid #777",transform:"rotate(-7deg)",animation:"float 4s ease-in-out infinite"}}/><div style={{position:"absolute",left:22,bottom:22}}><div style={{fontSize:9,color:"#e11d2e",letterSpacing:".18em"}}>03 / THE FINISH</div><h3 style={{margin:"8px 0 0",fontSize:18}}>Wipe. Refresh. Repeat.</h3></div></article>
        <article className="kv-card" style={{position:"relative",minHeight:290,overflow:"hidden",background:"radial-gradient(circle at 50% 40%,#303030,#101010 72%)",border:"1px solid #333",padding:24}}><div style={{position:"absolute",left:"calc(50% - 28px)",top:55,width:56,height:130,borderRadius:"10px 10px 8px 8px",background:"linear-gradient(90deg,#080808,#343434,#090909)",boxShadow:"14px 20px 24px #0008",display:"grid",placeItems:"center",color:"#fff",fontSize:8,fontWeight:900,letterSpacing:".12em",animation:"float 5s ease-in-out infinite"}}>KRELVEN</div><div style={{position:"absolute",left:"calc(50% - 80px)",top:175,width:100,height:24,borderRadius:5,background:"linear-gradient(90deg,#68452c,#d2a476,#8b5b37)",transform:"rotate(-12deg)"}}/><div style={{position:"absolute",left:"calc(50% - 30px)",top:192,width:100,height:55,background:"repeating-linear-gradient(0deg,#454545,#454545 2px,#5a5a5a 3px,#5a5a5a 5px)",transform:"rotate(8deg)"}}/><div style={{position:"absolute",left:22,bottom:22}}><div style={{fontSize:9,color:"#e11d2e",letterSpacing:".18em"}}>04 / THE KIT</div><h3 style={{margin:"8px 0 0",fontSize:18}}>Three essentials. One ritual.</h3></div></article>
      </div><style>{ "@media(max-width:760px){.kv-motionGrid{grid-template-columns:1fr!important}.kv-motionGrid article{min-height:260px!important}}" }</style>
    </section>
    <section className="kv-story kv-section" style={{padding:"105px 8%",display:"grid",gridTemplateColumns:".8fr 1.2fr",gap:60,alignItems:"center",background:"#111111"}}>
      <div style={{minHeight:350,background:"linear-gradient(145deg,#262626,#080808)",display:"grid",placeItems:"center",color:"#fff",fontSize:104,fontWeight:900,letterSpacing:"-.1em"}}>K.</div>
      <div><div style={{fontSize:10,letterSpacing:".2em",fontWeight:800,color:"#e11d2e"}}>OUR STORY · GONDA, INDIA</div><h2 style={{fontSize:"clamp(38px,5vw,58px)",letterSpacing:"-.06em",lineHeight:1.02}}>Two classmates.<br/>One shared idea.</h2><p style={{fontSize:14,lineHeight:1.9,color:"#c7c7c7"}}>KRELVEN began when Devadhi Dev Acharya and Ansh Modanwal met in Class 11. A shared interest in sneakers grew into an idea: to build a brand focused on sneaker care and the small details that help people look after the shoes they wear.</p><p style={{fontSize:14,lineHeight:1.9,color:"#c7c7c7"}}>Today, we're taking our first steps with a simple goal — make sneaker care easier, keep learning, and build KRELVEN one customer at a time.</p><div className="kv-founderGrid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginTop:28}}><div style={{borderTop:"1px solid #444",paddingTop:15}}><b>Devadhi Dev Acharya</b><div style={{fontSize:10,letterSpacing:".14em",color:"#e11d2e",marginTop:7}}>CO-FOUNDER</div></div><div style={{borderTop:"1px solid #444",paddingTop:15}}><b>Ansh Modanwal</b><div style={{fontSize:10,letterSpacing:".14em",color:"#e11d2e",marginTop:7}}>CO-FOUNDER</div></div></div></div>
    </section>
    <section className="kv-section" style={{padding:"90px 8%",background:"#171717",textAlign:"center"}}><div style={{fontSize:10,letterSpacing:".2em",color:"#e11d2e",fontWeight:800}}>QUESTIONS, ANSWERED</div><h2 style={{fontSize:"clamp(34px,5vw,54px)",letterSpacing:"-.06em"}}>A few things to know.</h2><div style={{maxWidth:760,margin:"38px auto 0",textAlign:"left",display:"grid",gap:12}}>{[["What comes in the kit?","One KRELVEN foam cleaner, one wooden rectangular brush and one dark grey microfiber cloth."],["How much does it cost?","The introductory kit price is ₹599 for the first 50 eligible orders. The regular kit price is ₹699."],["How do I pay?","After submitting your order request, scan the UPI QR code on the checkout page. Orders remain pending until payment is manually verified."],["How can I track my order?","Use the Track Order page with your order number and registered mobile number."]].map(([q,a])=><details key={q} style={{padding:20,borderBottom:"1px solid #333"}}><summary style={{fontWeight:700,cursor:"pointer"}}>{q}</summary><p style={{fontSize:13,lineHeight:1.8,color:"#aaa"}}>{a}</p></details>)}</div></section>
    <section className="kv-section" style={{padding:"88px 8%",background:"#d71920",textAlign:"center"}}><div style={{fontSize:10,letterSpacing:".2em",fontWeight:800}}>START WITH THE ESSENTIALS</div><h2 style={{fontSize:"clamp(38px,6vw,64px)",letterSpacing:"-.07em",lineHeight:1,margin:"18px 0 28px"}}>Care for Your Sneakers.</h2><a className="kv-btn" href="/shop" style={{...cta,background:"#090909",borderColor:"#090909"}}>SHOP KRELVEN ↗</a></section>
    <footer style={{padding:"55px 8% 28px",background:"#080808",color:"#fff"}}>
      <div style={{display:"flex",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}><div><b style={{fontSize:22,letterSpacing:".2em"}}>KRELVEN</b><p style={{fontSize:12,color:"#999"}}>Care for Your Sneakers.</p><div style={{display:"grid",gap:9,marginTop:12,fontSize:12}}>
        <a href="https://instagram.com/krelven.official" style={{color:"#777"}}>Instagram @krelven.official ↗</a>
        <a href="tel:+919695120573" style={{color:"#777",textDecoration:"none"}}>+91 96951 20573</a>
        <a href="mailto:Krelven.official@gmail.com" style={{color:"#777",textDecoration:"none"}}>Krelven.official@gmail.com</a>
      </div></div><div style={{display:"flex",gap:20,flexWrap:"wrap",fontSize:11}}>{[["SHOP","/shop"],["ABOUT","/about"],["FAQ","/faq"],["CONTACT","/contact"],["TRACK ORDER","/track-order"],["PRIVACY","/privacy-policy"],["TERMS","/terms"],["SHIPPING","/shipping-policy"],["RETURN POLICY","/refund-policy"]].map(([t,u])=><a key={u} href={u} style={{color:"#777",textDecoration:"none"}}>{t}</a>)}</div></div>
      <div style={{borderTop:"1px solid #292929",marginTop:36,paddingTop:20,fontSize:10,color:"#aaa"}}>© {new Date().getFullYear()} KRELVEN. All rights reserved.</div>
    </footer>
    <style>{"@media(max-width:760px){\n .kv-section{padding:52px 16px!important}\n .kv-hero{padding:46px 18px 38px!important;min-height:0!important}\n .kv-hero h1{font-size:clamp(36px,10vw,48px)!important;line-height:1.04!important}\n .kv-section h2{font-size:clamp(29px,8vw,40px)!important;line-height:1.08!important}\n .kv-section p{font-size:14px!important;line-height:1.75!important}\n .kv-steps{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;margin-top:26px!important}\n .kv-stepCard{padding:15px!important;min-height:0!important}\n .kv-stepCard h3{font-size:13px!important;line-height:1.35}\n .kv-stepCard p{font-size:13px!important;line-height:1.6!important}\n .kv-motionGrid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n .kv-motionGrid article{min-height:230px!important;padding:14px!important}\n .kv-motionGrid article h3{font-size:14px!important}\n .kv-story{grid-template-columns:minmax(0,1fr)!important;gap:22px!important;padding:50px 18px!important}\n .kv-story>div:first-child{min-height:180px!important;font-size:72px!important}\n .kv-founderGrid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}\n .kv-founderGrid b{font-size:13px!important}\n footer{padding:38px 18px 22px!important}\n footer a{font-size:12px!important}\n}\n@media(max-width:380px){\n .kv-steps,.kv-motionGrid{grid-template-columns:minmax(0,1fr)!important}\n .kv-motionGrid article{min-height:220px!important}\n}"}</style>
    <style>{'@media(max-width:760px){.kv-hero,.kv-section{min-height:0!important;box-sizing:border-box}.kv-story{min-height:0!important}.kv-hero{align-content:center!important}.kv-section{justify-content:flex-start!important}}@media(min-width:761px){.kv-hero,.kv-section{min-height:0!important;box-sizing:border-box}}'}</style>
  </main>
}

// Publish diagnostic refresh
