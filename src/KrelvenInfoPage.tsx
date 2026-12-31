import * as React from "react"

const KREL_HERO="https://framerusercontent.com/images/tDntmUo9U9vwxEl2VH2ofWyhoU8.png"
const KREL_BRUSH="https://framerusercontent.com/images/ZiSOrLbL53rc5JBQEGvyjnJLrQ.png"
const KREL_KIT="https://framerusercontent.com/images/ILdG97FNmQFaiYbztyDK6oGA.png"
const KREL_CLOTH="https://framerusercontent.com/images/TDAp3jsduGNUNmXbnAQPTJoOb5M.png"
const KREL_ORIG_BRUSH="https://framerusercontent.com/images/l8lxgiPMNWFusVUTDMkgLhWttec.webp"
const KREL_ORIG_CLOTH="https://framerusercontent.com/images/QTQPmcFqHkgu3bRdfiKwhDQWuA.webp"

const TRACK_URL = "https://eqyupmylqwyinuvqtpoh.supabase.co/functions/v1/krelven-track"
const KEY = "sb_publishable_4VxjWI9pcgQH3_NgZNrbbg_LbSiDJvq"

export default function KrelvenInfoPage({title="KRELVEN",description="Care for Your Sneakers.",style}) {
  const [orderNo,setOrderNo] = React.useState("")
  const [mobile,setMobile] = React.useState("")
  const [track,setTrack] = React.useState(null)
  const [busy,setBusy] = React.useState(false)
  const [error,setError] = React.useState("")
  const [cartItems,setCartItems] = React.useState({"KRELVEN-KIT":0,"KRELVEN-FOAM":0})
  const [catalog,setCatalog] = React.useState(null)
  React.useEffect(()=>{fetch("https://eqyupmylqwyinuvqtpoh.supabase.co/functions/v1/krelven-catalog",{headers:{apikey:KEY}}).then(r=>r.ok?r.json():null).then(setCatalog).catch(()=>{})},[])
  React.useEffect(() => { try { const saved=JSON.parse(localStorage.getItem("krelven_cart_items") || "null"); if(saved && typeof saved==="object") setCartItems({"KRELVEN-KIT":Math.min(5,Math.max(0,Number(saved["KRELVEN-KIT"])||0)),"KRELVEN-FOAM":Math.min(5,Math.max(0,Number(saved["KRELVEN-FOAM"])||0))}); else { const legacy=Math.min(5,Math.max(0,Number(localStorage.getItem("krelven_cart_qty")||0))); if(legacy) { const migrated={"KRELVEN-KIT":legacy,"KRELVEN-FOAM":0}; setCartItems(migrated); localStorage.setItem("krelven_cart_items",JSON.stringify(migrated)); } } } catch {} }, [])
  React.useEffect(() => { const nodes=document.querySelectorAll(".kv-product-gallery,.kv-product-summary,.kv-product-details,.kv-inside-grid article,.kv-how-grid>div,.kv-about-panel,.kv-contact-panel"); if(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; if(!("IntersectionObserver" in window)) return; const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("kv-info-in-view");observer.unobserve(entry.target)}})},{threshold:.12,rootMargin:"0px 0px -35px 0px"}); nodes.forEach(node=>{node.classList.add("kv-info-reveal");observer.observe(node)}); return ()=>observer.disconnect() }, [])
  const saveCart = next => { setCartItems(next); try { localStorage.setItem("krelven_cart_items",JSON.stringify(next)); localStorage.removeItem("krelven_cart_qty") } catch {} }
  const addToCart = (sku="KRELVEN-KIT") => { const next={...cartItems,[sku]:Math.min(5,Math.max(1,(Number(cartItems[sku])||0)+1))}; saveCart(next); window.location.href = "/cart" }
  const changeCartQty = (sku,n) => saveCart({...cartItems,[sku]:Math.max(0,Math.min(5,Number(n)||0))})
  const kitPrice = Number(catalog?.products?.find(p=>p.sku==="KRELVEN-KIT")?.price_rupees ?? 599)
  const bottlePrice = Number(catalog?.products?.find(p=>p.sku==="KRELVEN-FOAM")?.price_rupees ?? 399)
  const cartTotal = cartItems["KRELVEN-KIT"]*kitPrice + cartItems["KRELVEN-FOAM"]*bottlePrice
  const cartCount = cartItems["KRELVEN-KIT"] + cartItems["KRELVEN-FOAM"]
  const t = String(title || "").toLowerCase()
  const isTrack = t.includes("track")
  const isCart = t.includes("cart")
  const isShop = t.includes("shop") || t.includes("cleaning kit")
  const isAbout = t.includes("story")
  const isContact = t.includes("contact")
  const isFaq = t.includes("frequently")
  const isOrder = t.includes("confirmation")
  const isPrivacy = t.includes("privacy")
  const isLegal = isPrivacy || t.includes("terms") || t.includes("shipping") || t.includes("refund") || t.includes("return")
  const shell = {width:"100%",minHeight:"100vh",background:"#090909",color:"#f5f5f5",fontFamily:"Arial,sans-serif",padding:"clamp(28px,7vw,88px) 6%",boxSizing:"border-box"}
  const panel = {background:"#171717",border:"1px solid #333",padding:"clamp(22px,4vw,38px)"}
  const btn = {display:"inline-block",background:"#d71920",color:"#fff",padding:"16px 22px",textDecoration:"none",fontSize:11,fontWeight:800,letterSpacing:".14em",border:0,cursor:"pointer"}
  const trackOrder = async e => {
    e.preventDefault(); setBusy(true); setError(""); setTrack(null)
    try {
      const r = await fetch(TRACK_URL,{method:"POST",headers:{"Content-Type":"application/json","apikey":KEY},body:JSON.stringify({order_number:orderNo,mobile})})
      const data = await r.json()
      if(!r.ok) throw new Error(data?.error || "We couldn't find this order.")
      setTrack(data)
    } catch(e) { setError(e?.message || "Tracking is temporarily unavailable.") }
    finally { setBusy(false) }
  }
  const header = <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:18,flexWrap:"wrap",borderBottom:"1px solid #e6e4df",paddingBottom:22}}>
    <a href="/" style={{fontSize:21,fontWeight:900,letterSpacing:".2em",color:"#fff",textDecoration:"none"}}>KRELVEN</a>
    <nav className="kv-desktopNav" aria-label="Main navigation" style={{display:"flex",gap:18,flexWrap:"wrap",fontSize:10,fontWeight:800,letterSpacing:".12em"}}>
      {[["HOME","/"],["SHOP","/shop"],["OUR STORY","/about"],["FAQ","/faq"],["TRACK","/track-order"],["CONTACT","/contact"],["CART","/cart"]].map(([x,u])=><a key={u} href={u} style={{color:"#bbb",textDecoration:"none"}}>{x}</a>)}
    </nav>
    <details className="kv-mobileNav">
      <summary aria-label="Open navigation menu">MENU <span aria-hidden="true">☰</span></summary>
      <nav aria-label="Mobile navigation">
        {[["HOME","/"],["SHOP","/shop"],["OUR STORY","/about"],["FAQ","/faq"],["TRACK ORDER","/track-order"],["CONTACT","/contact"],["CART","/cart"]].map(([x,u])=><a key={u} href={u}>{x}</a>)}
      </nav>
    </details>
  </header>
  return <main className="kv-info-page" style={{...style,...shell,overflowX:"hidden"}}>
    <div style={{maxWidth:1120,margin:"0 auto"}}>
      {header}
      <div className="kv-info-content" style={{maxWidth:850,margin:"80px auto"}}>
        <div style={{fontSize:10,letterSpacing:".2em",fontWeight:800,color:"#e11d2e"}}>KRELVEN / INFORMATION</div>
        <h1 style={{fontSize:"clamp(42px,7vw,76px)",lineHeight:.98,letterSpacing:"-.065em",margin:"18px 0 22px"}}>{title}</h1>
        {isShop ? <div className="kv-product-page">
          <div className="kv-product-layout">
            <section className="kv-product-gallery" style={{...panel,padding:14}}>
              <div className="kv-product-stage" style={{padding:0,background:"#111",border:"1px solid #343434"}}><img src={KREL_KIT} alt="Complete KRELVEN kit with foam cleaner, wooden brush and dark grey microfiber cloth" style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}}/><div className="kv-product-stage-label">THE COMPLETE THREE-PIECE KIT</div></div>
              <div className="kv-product-thumbs"><div className="kv-thumb kv-thumb-active"><img src={KREL_KIT} alt="Complete KRELVEN kit"/><small>THE KIT</small></div><div className="kv-thumb"><img src={KREL_BRUSH} alt="KRELVEN wooden brush"/><small>WOODEN BRUSH</small></div><div className="kv-thumb"><img src={KREL_CLOTH} alt="Dark grey microfiber cloth"/><small>MICROFIBER</small></div></div>
            </section>
            <section className="kv-product-summary" style={panel}>
              <div className="kv-product-eyebrow">KRELVEN / SNEAKER CARE</div>
              <h2 className="kv-product-title">Sneaker Cleaning Kit</h2>
              <p className="kv-product-subtitle">A simple three-piece routine for your everyday sneakers.</p>
              <div className="kv-product-price"><strong>₹{kitPrice}</strong>{kitPrice<699 && <del>₹699</del>}<span>{catalog?.offer?.active ? "INTRODUCTORY PRICE" : "REGULAR PRICE"}</span></div>
              <button type="button" onClick={()=>addToCart("KRELVEN-KIT")} className="kv-product-add">ADD TO CART — ₹{kitPrice} <span>↗</span></button>
              <button type="button" onClick={()=>addToCart("KRELVEN-KIT")} className="kv-product-buy" style={{background:"#d71920",border:"1px solid #d71920",color:"#fff",justifyContent:"center",marginTop:10}}>BUY NOW <span>↗</span></button>
              <a href="/cart" className="kv-product-buy">VIEW CART <span>→</span></a>
              <div className="kv-product-trust"><div><b>01</b><span>Order online</span></div><div><b>02</b><span>UPI payment</span></div><div><b>03</b><span>Track your order</span></div></div>
              <p className="kv-product-shipping">A flat ₹99 delivery charge is added once per order at checkout.</p>
            </section>
          </div>
          <section className="kv-product-details" style={{...panel,marginTop:24,display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,1.2fr)",gap:24,alignItems:"center"}}>
            <img src={KREL_HERO} alt="KRELVEN foam cleaner bottle" style={{width:"100%",maxHeight:280,objectFit:"contain",background:"#101010",border:"1px solid #333"}}/>
            <div><div className="kv-product-eyebrow">KRELVEN / SINGLE PRODUCT</div><h2 style={{fontSize:28}}>Shoe Cleaner Foam Bottle</h2><p style={{fontSize:14,lineHeight:1.8,color:"#aaa"}}>The foam cleaner on its own. Brush and microfiber cloth are not included.</p><div style={{fontSize:30,fontWeight:900,margin:"14px 0"}}>₹{bottlePrice} {bottlePrice<499 && <del style={{fontSize:16,color:"#888"}}>₹499</del>}</div><button type="button" onClick={()=>addToCart("KRELVEN-FOAM")} style={btn}>ADD BOTTLE TO CART ↗</button></div>
          </section>
          <section className="kv-product-details" style={panel}>
            <div className="kv-product-eyebrow">MADE FOR YOUR DAILY ROTATION</div><h2>Everything you need. Nothing extra.</h2>
            <p className="kv-detail-intro">A considered shoe-care set with three useful essentials, designed to make your regular cleaning routine simple.</p>
            <div className="kv-inside-grid"><article><img src={KREL_HERO} alt="KRELVEN foam cleaner and complete kit" style={{width:"100%",height:150,objectFit:"cover",borderRadius:8,marginBottom:12}}/><b>01</b><h3>Foam Cleaner</h3><p>KRELVEN foam cleaner for everyday surface dirt and routine sneaker care.</p></article><article><img src={KREL_BRUSH} alt="KRELVEN wooden rectangular brush with label" style={{width:"100%",height:150,objectFit:"cover",borderRadius:8,marginBottom:12}}/><b>02</b><h3>Wooden Brush</h3><p>A wooden rectangular brush for controlled, careful cleaning.</p></article><article><img src={KREL_CLOTH} alt="KRELVEN dark grey microfiber cloth" style={{width:"100%",height:150,objectFit:"cover",borderRadius:8,marginBottom:12}}/><b>03</b><h3>Microfiber Cloth</h3><p>A dark grey microfiber cloth to wipe away remaining foam and residue.</p></article></div>
          </section>
          <section className="kv-product-details" style={panel}>
            <div className="kv-product-eyebrow">THE KRELVEN ROUTINE</div><h2>Three simple steps.</h2>
            <div className="kv-how-grid"><div><b>01 / PREPARE</b><p>Remove loose dust from the shoe surface before cleaning.</p></div><div><b>02 / CLEAN</b><p>Apply a suitable amount of foam and gently work with the wooden brush. Test delicate materials on a small hidden area first.</p></div><div><b>03 / WIPE</b><p>Wipe away residue with the microfiber cloth and allow the shoe to dry naturally.</p></div></div>
          </section>
          <section className="kv-product-details kv-product-faq" style={panel}>
            <div className="kv-product-eyebrow">NEED TO KNOW</div><h2>Product information</h2>
            <details><summary>What comes inside the kit?</summary><p>One KRELVEN foam cleaner bottle, one wooden rectangular brush and one dark grey microfiber cloth.</p></details>
            <details><summary>What is the introductory price?</summary><p>₹599 for the first 50 eligible kit orders. The regular kit price is ₹699. The server checks current offer availability at checkout.</p></details>
            <details><summary>How do I place an order?</summary><p>Add the kit to your cart, enter your delivery details at checkout and submit your order request. Follow the UPI payment instructions shown after the order is created.</p></details>
            <details><summary>Is payment confirmed automatically?</summary><p>No. UPI payments are manually verified by KRELVEN. Your order remains pending until payment is checked.</p></details>
            <details><summary>How can I track my order?</summary><p>Use the Track Order page with your order number and registered mobile number after your order is processed.</p></details>
          </section>
        </div> : isCart ? <div className="kv-cart-layout" style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(260px,.8fr)",gap:24,alignItems:"start"}}>
          <section style={panel}>
            {cartItems["KRELVEN-KIT"]>0 && <div style={{display:"grid",gridTemplateColumns:"110px minmax(0,1fr)",gap:16,padding:"16px 0",borderBottom:"1px solid #333",alignItems:"center"}}>
              <img src={KREL_KIT} alt="KRELVEN Sneaker Cleaning Kit" style={{width:110,height:130,objectFit:"contain",background:"#101010"}}/>
              <div><div style={{fontSize:10,letterSpacing:".14em",color:"#e11d2e"}}>THREE-PIECE KIT</div><h2 style={{fontSize:21,margin:"8px 0"}}>Sneaker Cleaning Kit</h2><b>₹599</b><div style={{display:"flex",alignItems:"center",gap:12,marginTop:12}}><button type="button" onClick={()=>changeCartQty("KRELVEN-KIT",cartItems["KRELVEN-KIT"]-1)} aria-label="Decrease kit quantity">−</button><b>{cartItems["KRELVEN-KIT"]}</b><button type="button" onClick={()=>changeCartQty("KRELVEN-KIT",cartItems["KRELVEN-KIT"]+1)} disabled={cartItems["KRELVEN-KIT"]>=5} aria-label="Increase kit quantity">+</button><button type="button" onClick={()=>changeCartQty("KRELVEN-KIT",0)} style={{marginLeft:8,color:"#aaa",background:"transparent",border:0,textDecoration:"underline"}}>Remove</button></div></div>
            </div>}
            {cartItems["KRELVEN-FOAM"]>0 && <div style={{display:"grid",gridTemplateColumns:"110px minmax(0,1fr)",gap:16,padding:"16px 0",borderBottom:"1px solid #333",alignItems:"center"}}>
              <img src={KREL_HERO} alt="KRELVEN Shoe Cleaner Foam Bottle" style={{width:110,height:130,objectFit:"contain",background:"#101010"}}/>
              <div><div style={{fontSize:10,letterSpacing:".14em",color:"#e11d2e"}}>SINGLE BOTTLE</div><h2 style={{fontSize:21,margin:"8px 0"}}>Shoe Cleaner Foam Bottle</h2><b>₹399</b><div style={{display:"flex",alignItems:"center",gap:12,marginTop:12}}><button type="button" onClick={()=>changeCartQty("KRELVEN-FOAM",cartItems["KRELVEN-FOAM"]-1)} aria-label="Decrease bottle quantity">−</button><b>{cartItems["KRELVEN-FOAM"]}</b><button type="button" onClick={()=>changeCartQty("KRELVEN-FOAM",cartItems["KRELVEN-FOAM"]+1)} disabled={cartItems["KRELVEN-FOAM"]>=5} aria-label="Increase bottle quantity">+</button><button type="button" onClick={()=>changeCartQty("KRELVEN-FOAM",0)} style={{marginLeft:8,color:"#aaa",background:"transparent",border:0,textDecoration:"underline"}}>Remove</button></div></div>
            </div>}
            {cartCount===0 && <div style={{fontSize:14,color:"#aaa"}}>Your cart is empty. <a href="/shop" style={{color:"#fff"}}>Return to shop</a>.</div>}
            <a href="/shop" style={{display:"inline-block",marginTop:20,color:"#fff",fontSize:11,letterSpacing:".1em"}}>＋ ADD MORE PRODUCTS</a>
          </section>
          <aside style={panel}>
            <div style={{fontSize:10,letterSpacing:".16em",color:"#888"}}>ORDER SUMMARY</div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:22,fontSize:13}}><span>Kit × {cartItems["KRELVEN-KIT"]}</span><b>₹{cartItems["KRELVEN-KIT"]*kitPrice}</b></div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:14,fontSize:13}}><span>Bottle × {cartItems["KRELVEN-FOAM"]}</span><b>₹{cartItems["KRELVEN-FOAM"]*bottlePrice}</b></div>
            <div style={{display:"flex",justifyContent:"space-between",borderTop:"1px solid #444",paddingTop:18,marginTop:18,fontSize:17}}><b>Estimated subtotal</b><b>₹{cartTotal}</b></div>
            <p style={{fontSize:12,lineHeight:1.7,color:"#aaa"}}>Final offer, stock and shipping are confirmed securely at checkout.</p>
            {cartCount>0 && <a href="/checkout" style={{...btn,display:"block",textAlign:"center",marginTop:22}}>CONTINUE TO CHECKOUT →</a>}
          </aside>
        </div>: isTrack ? <section style={panel}>
          <p style={{fontSize:14,lineHeight:1.8,color:"#c7c7c7"}}>Enter the order number and the mobile number used at checkout. For privacy, both details are required.</p>
          <form onSubmit={trackOrder} style={{display:"grid",gap:16,maxWidth:520}}>
            <label style={{fontSize:11,fontWeight:800,letterSpacing:".08em"}}>ORDER NUMBER<input required value={orderNo} onChange={e=>setOrderNo(e.target.value)} placeholder="KRV-XXXXXXXXXX" style={{display:"block",width:"100%",boxSizing:"border-box",padding:15,marginTop:8,border:"1px solid #444",background:"#111",color:"#fff"}}/></label>
            <label style={{fontSize:11,fontWeight:800,letterSpacing:".08em"}}>REGISTERED MOBILE<input required inputMode="numeric" value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="10-digit mobile number" style={{display:"block",width:"100%",boxSizing:"border-box",padding:15,marginTop:8,border:"1px solid #444"}}/></label>
            {error && <p role="alert" style={{color:"#a21b13",fontSize:13}}>{error}</p>}
            <button disabled={busy} style={btn}>{busy?"CHECKING…":"TRACK ORDER →"}</button>
          </form>
          {track && <div style={{marginTop:28,padding:22,background:"#111111",border:"1px solid #333"}}>
            <b>{track.order.order_number}</b><p style={{fontSize:13,color:"#c7c7c7"}}>Payment: {track.order.payment_status} · Order: {track.order.order_status}</p>
            <p style={{fontSize:13,color:"#c7c7c7"}}>Courier: {track.order.courier || "Not assigned"} · Tracking: {track.order.tracking_number || "Not available yet"}</p>
            {(track.history || []).map((h,i)=><div key={i} style={{borderTop:"1px solid #ddd",paddingTop:12,marginTop:12,fontSize:12}}>{h.new_status} · {new Date(h.created_at).toLocaleString()}</div>)}
          </div>}
        </section> : isAbout ? <div className="kv-about-page">
  <section className="kv-about-panel" style={panel}>
    <div className="kv-product-eyebrow">OUR BEGINNING</div>
    <h2 style={{fontSize:"clamp(27px,4vw,40px)",letterSpacing:"-.045em",margin:"14px 0"}}>Two classmates. One shared idea.</h2>
    <p style={{fontSize:16,lineHeight:1.9,color:"#c7c7c7"}}>KRELVEN began when Devadhi Dev Acharya and Ansh Modanwal met in Class 11. A shared interest in sneakers grew into an idea: to build a brand focused on sneaker care and the small details that help people look after the shoes they wear.</p>
    <p style={{fontSize:16,lineHeight:1.9,color:"#c7c7c7"}}>What started as an idea between two classmates became KRELVEN — a sneaker-care brand built one step at a time. Our goal is simple: make sneaker care easier, keep improving, and serve our first customers well.</p>
  </section>
  <section className="kv-about-panel" style={{...panel,marginTop:18}}>
    <div className="kv-product-eyebrow">THE PEOPLE BEHIND THE BRAND</div><h2 style={{fontSize:"clamp(26px,4vw,38px)",letterSpacing:"-.04em",margin:"14px 0 22px"}}>Meet the co-founders.</h2>
    <div className="kv-founder-cards">
      <article><span>01 / CO-FOUNDER</span><h3>Devadhi Dev Acharya</h3><p>Co-building KRELVEN with a focus on thoughtful products, customer experience and steady progress.</p></article>
      <article><span>02 / CO-FOUNDER</span><h3>Ansh Modanwal</h3><p>Co-building the brand and shaping its direction, product experience and community.</p></article>
    </div>
  </section>
  <section className="kv-about-panel" style={{...panel,marginTop:18}}>
    <div className="kv-product-eyebrow">WHAT WE BELIEVE</div><h2 style={{fontSize:"clamp(25px,4vw,36px)",margin:"14px 0"}}>Care in the details.</h2>
    <div className="kv-about-values">
      <article><b>01</b><h3>Keep it simple</h3><p>Useful essentials and clear steps, without making everyday shoe care complicated.</p></article>
      <article><b>02</b><h3>Build with care</h3><p>Listen, learn and improve with every customer interaction.</p></article>
      <article><b>03</b><h3>Grow responsibly</h3><p>Build KRELVEN one thoughtful step at a time.</p></article>
    </div>
  </section>
</div> : isContact ? <div className="kv-contact-page">
  <section className="kv-contact-panel" style={panel}>
    <div className="kv-product-eyebrow">GET IN TOUCH</div><h2 style={{fontSize:"clamp(27px,4vw,40px)",letterSpacing:"-.045em",margin:"14px 0"}}>We are here to help.</h2>
    <p style={{fontSize:15,lineHeight:1.8,color:"#c7c7c7"}}>For product questions, order support and collaboration enquiries, contact the KRELVEN team using one of the channels below.</p>
    <div className="kv-contact-cards">
      <a href="tel:+919695120573"><span>CALL / PHONE</span><b>+91 96951 20573</b><small>For order and product support</small></a>
      <a href="mailto:Krelven.official@gmail.com"><span>EMAIL</span><b>Krelven.official@gmail.com</b><small>Send us your enquiry</small></a>
      <a href="https://instagram.com/krelven.official" target="_blank" rel="noreferrer"><span>INSTAGRAM</span><b>@krelven.official</b><small>Message the KRELVEN team ↗</small></a>
    </div>
  </section>
  <section className="kv-contact-panel" style={{...panel,marginTop:18}}>
    <div className="kv-product-eyebrow">HOW CAN WE HELP?</div><h2 style={{fontSize:"clamp(25px,4vw,36px)",margin:"14px 0"}}>Choose the right conversation.</h2>
    <div className="kv-contact-topics">
      <article><b>ORDER SUPPORT</b><p>Share your order number when asking about an existing order. Never send your UPI PIN or OTP.</p></article>
      <article><b>PRODUCT QUESTIONS</b><p>Ask us about the kit contents, product use or general care instructions.</p></article>
      <article><b>COLLABORATIONS</b><p>For creator and brand collaboration enquiries, message us on Instagram.</p></article>
    </div>
  </section>
</div> : isFaq ? <section style={panel}>
          {[["What comes in the kit?","One KRELVEN foam cleaner, one wooden rectangular brush and one dark grey microfiber cloth."],["How much does the kit cost?","The introductory price is ₹599 for the first 50 eligible kit orders. The regular price is ₹699."],["What is the delivery charge?","A flat ₹99 delivery charge applies once per order, regardless of the number of items in that shipment."],["How do I pay?","After submitting your order request, scan the UPI QR code on the checkout page and pay the exact amount. Payment is manually verified."],["When will my order be shipped?","Orders are processed after payment verification. Courier timelines will depend on the delivery location and shipping partner."],["How do I track my order?","Use the Track Order page with your order number and registered mobile number."],["How can I contact KRELVEN?","Message @krelven.official on Instagram."]] .map(([q,a])=><details key={q} style={{padding:"18px 0",borderBottom:"1px solid #333"}}><summary style={{fontWeight:700,cursor:"pointer"}}>{q}</summary><p style={{fontSize:13,lineHeight:1.8,color:"#aaa"}}>{a}</p></details>)}
        </section> : isOrder ? <section style={panel}><h2>Order requests are confirmed after payment verification.</h2><p style={{fontSize:14,lineHeight:1.8,color:"#c7c7c7"}}>If you have just placed an order, check the confirmation details shown at checkout. Your order remains pending until KRELVEN manually verifies the UPI payment.</p><a href="/track-order" style={btn}>TRACK AN ORDER ↗</a></section> : isLegal ? <section style={panel}>
          <p style={{fontSize:13,lineHeight:1.8,color:"#aaa"}}>{description}</p>
          {t.includes("refund") || t.includes("return") ? <>
            <h2 style={{fontSize:19}}>Returns, replacements and refunds</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}><b>Change of mind:</b> KRELVEN does not accept returns or exchanges because of a change of mind, ordering by mistake, or personal preference. Please check the product details and order summary before submitting your order.</p>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}><b>Damaged, defective, incomplete or incorrect orders:</b> This policy does not limit any rights available under applicable consumer-protection law. If your order arrives damaged, defective, incomplete, or different from what you ordered, contact us promptly with your order number and clear supporting photos. We will review the issue and provide an appropriate remedy where required by law.</p>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}><b>Payment issues:</b> If you believe you paid but your payment is not reflected, contact us with the order number and UPI transaction reference. Never send your UPI PIN, OTP, or banking password.</p>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>Where a refund is due, it will be arranged in accordance with applicable law and the verified payment details. Bank or UPI processing times may vary.</p>
          </> : t.includes("terms") ? <>
            <h2 style={{fontSize:19}}>Orders and acceptance</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>Submitting the checkout form creates an order request; it does not by itself confirm acceptance, dispatch, or payment. An order remains pending until KRELVEN checks the details, stock and UPI payment. We will contact you if an order cannot be fulfilled.</p>
            <h2 style={{fontSize:19}}>Product, price and availability</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>The kit contains one KRELVEN foam cleaner bottle, one wooden rectangular brush and one dark grey microfiber cloth. The regular kit price is ₹699. The introductory ₹599 price applies only to eligible orders while the first-50 offer remains available. A flat ₹99 delivery charge applies once per order. The checkout summary and server-confirmed order total take precedence over estimates shown elsewhere on the site.</p>
            <h2 style={{fontSize:19}}>Customer information and payment</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>You are responsible for providing accurate contact and delivery details. Payment is currently made by UPI and manually verified by KRELVEN. Do not share your UPI PIN, OTP, or banking password with anyone, including KRELVEN.</p>
            <h2 style={{fontSize:19}}>Website use and legal rights</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>Website content and brand materials belong to KRELVEN or their respective owners and may not be copied for commercial use without permission. Nothing in these terms removes rights that cannot legally be excluded under applicable Indian law. These terms may be updated when the website or business processes change; the effective date is shown below.</p>
          </> : t.includes("shipping") ? <>
            <h2 style={{fontSize:19}}>Shipping charges</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>A flat ₹99 delivery charge applies once per order, regardless of the number of items in the shipment. The charge is added to the order total at checkout before the order request is submitted.</p>
            <h2 style={{fontSize:19}}>Processing and delivery</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>Order processing begins after KRELVEN verifies the UPI payment and confirms the order. Delivery timelines depend on the destination and courier partner; an exact delivery date cannot be guaranteed. Tracking details will be shared when a courier and tracking number are assigned.</p>
            <h2 style={{fontSize:19}}>Delivery details and support</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>Please check that your name, phone number, PIN code and complete address are correct before submitting the order. If you notice an error, contact KRELVEN as soon as possible. Address corrections may not be possible after dispatch.</p>
          </> : isPrivacy ? <>
            <h2 style={{fontSize:19}}>Information we collect</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>When you place an order or contact us, we may collect your name, mobile number, optional email address, delivery address, city, state, PIN code, order quantity, order number and support messages. If you voluntarily send a payment reference, we may use it to identify and verify your payment.</p>
            <h2 style={{fontSize:19}}>Website analytics</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>We use a randomly generated browser identifier stored in your browser's local storage to measure unique browser visits, page views and recent activity. Our analytics records contain a one-way hash of that identifier, the page path and event timestamp; they do not contain your name, contact details or IP address. Clearing browser storage or using another browser or device may be counted as a new visitor. Analytics are used to understand website traffic and improve the site.</p>
            <h2 style={{fontSize:19}}>How we use information</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>We use this information to receive and process order requests, verify UPI payments, arrange delivery, provide order tracking, respond to questions, understand website traffic, prevent misuse and maintain necessary business records.</p>
            <h2 style={{fontSize:19}}>Sharing and payment</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>We share only the information needed with courier or delivery partners to fulfil an order, and where disclosure is required by law. We do not ask for or store your UPI PIN, OTP, or banking password. UPI payments are handled through your chosen payment app and are manually checked by KRELVEN; this website does not automatically verify payment.</p>
            <h2 style={{fontSize:19}}>Storage, security and your choices</h2>
            <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>Order records are accessible only to authorised administrators and are retained for as long as reasonably needed for order support, business records and legal obligations. We use reasonable safeguards, but no online system can be guaranteed completely secure. For a privacy question or request relating to your information, contact us using the details below.</p>
          </> : <h2 style={{fontSize:19}}>Seller and policy details</h2>}
          <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}><b>Legal seller name:</b> Devadhi Dev Acharya<br/><b>Business address:</b> RP Lawn Backgate, Gonda, Uttar Pradesh, India<br/><b>Policy effective date:</b> 14 December 2026</p>
          <p style={{fontSize:13,lineHeight:1.9,color:"#c7c7c7"}}>Customer support: <a href="tel:+919695120573" style={{color:"#f5f5f5"}}>+91 96951 20573</a> · <a href="mailto:Krelven.official@gmail.com" style={{color:"#f5f5f5"}}>Krelven.official@gmail.com</a>.</p>
          
        </section> : <section style={panel}><p style={{fontSize:15,lineHeight:1.8,color:"#c7c7c7"}}>{description}</p><a href="/" style={btn}>BACK TO HOME ↗</a></section>}
      </div>
      <footer style={{borderTop:"1px solid #333",paddingTop:22,display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap",fontSize:11,color:"#888"}}>
        <span>© {new Date().getFullYear()} KRELVEN · Care for Your Sneakers.</span>
        <span><a href="/privacy-policy" style={{color:"#aaa"}}>Privacy</a> · <a href="/terms" style={{color:"#aaa"}}>Terms</a> · <a href="/shipping-policy" style={{color:"#aaa"}}>Shipping</a> · <a href="/refund-policy" style={{color:"#aaa"}}>Return Policy</a></span>
      </footer>
      <style>{`@view-transition{navigation:auto}
      .kv-product-page{display:grid;gap:22px}.kv-product-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:22px;align-items:start}
      .kv-product-stage{height:390px;position:relative;overflow:hidden;display:grid;place-items:center;background:radial-gradient(circle at 50% 43%,#303030 0%,#171717 52%,#090909 100%);border:1px solid #343434}
      .kv-thumb img{display:block;width:100%;height:54px;object-fit:contain;border-radius:4px;margin:0 auto 5px}.kv-thumb{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0}.kv-product-stage>img{animation:kvKitPhotoReveal .8s cubic-bezier(.22,1,.36,1) both}@keyframes kvKitPhotoReveal{from{opacity:0;transform:scale(1.035);filter:blur(5px)}to{opacity:1;transform:scale(1);filter:blur(0)}}

      .kv-product-orbit{position:absolute;width:66%;aspect-ratio:1;border:1px solid #ffffff16;border-radius:50%;box-shadow:0 0 0 34px #ffffff06,0 0 0 68px #ffffff04}
      .kv-product-bottle{position:absolute;z-index:2;width:112px;height:205px;border-radius:15px 15px 12px 12px;background:linear-gradient(90deg,#070707,#242424 28%,#111 76%,#050505);box-shadow:18px 25px 35px #0009;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#fff;transform:translate(-40px,-5px);animation:kvBottleFloat 5s ease-in-out infinite}
      .kv-bottle-cap{position:absolute;top:-22px;width:55px;height:24px;border-radius:5px 5px 2px 2px;background:linear-gradient(90deg,#151515,#444,#111)}
      .kv-product-bottle b{font-size:14px;letter-spacing:.15em}.kv-product-bottle small{font-size:6px;letter-spacing:.12em;margin-top:10px;color:#ddd}.kv-product-bottle i{font-size:5px;font-style:normal;margin-top:26px;color:#aaa}
      .kv-product-brush{position:absolute;z-index:3;width:125px;height:34px;border-radius:4px;background:linear-gradient(90deg,#9b7046,#d0a16d,#8a603b);transform:rotate(-20deg) translate(65px,75px);box-shadow:7px 12px 15px #0008}.kv-product-brush span{position:absolute;left:8px;right:8px;bottom:-8px;height:10px;background:repeating-linear-gradient(90deg,#242424,#242424 2px,#777 3px,#777 4px)}
      .kv-product-cloth{position:absolute;z-index:1;width:116px;height:74px;right:10%;bottom:16%;border-radius:5px;background:repeating-linear-gradient(0deg,#393939,#393939 3px,#555 4px,#555 5px);transform:rotate(9deg);box-shadow:10px 15px 18px #0008}
      .kv-product-stage-label{position:absolute;bottom:15px;left:0;right:0;text-align:center;font-size:8px;letter-spacing:.2em;color:#aaa}
      .kv-product-thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.kv-thumb{height:72px;border:1px solid #383838;background:#111;display:flex;align-items:center;justify-content:center;gap:5px;flex-direction:column}.kv-thumb-active{border-color:#d71920}.kv-thumb small{font-size:7px;letter-spacing:.12em;color:#aaa}.kv-thumb b{font-size:16px}.kv-thumb-brush{width:45px;height:10px;background:#b68b5d;border-radius:2px}.kv-thumb-cloth{width:32px;height:22px;background:repeating-linear-gradient(0deg,#444,#444 2px,#666 3px,#666 4px)}
      .kv-product-eyebrow{font-size:9px;letter-spacing:.19em;color:#e11d2e;font-weight:800}.kv-product-title{font-size:clamp(30px,4vw,46px);line-height:1.02;letter-spacing:-.055em;margin:16px 0 10px}.kv-product-subtitle{font-size:13px;line-height:1.7;color:#aaa}.kv-product-price{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin:24px 0 10px}.kv-product-price strong{font-size:42px;letter-spacing:-.06em}.kv-product-price del{font-size:15px;color:#888}.kv-product-price span{font-size:8px;letter-spacing:.14em;color:#aaa}.kv-product-offer{font-size:9px;letter-spacing:.1em;color:#fff;background:#241012;border-left:3px solid #d71920;padding:12px;margin:14px 0 18px}
      .kv-product-add,.kv-product-buy{width:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;padding:17px 18px;margin-top:10px;text-decoration:none;font-size:10px;font-weight:900;letter-spacing:.12em;cursor:pointer}.kv-product-add{border:0;background:#d71920;color:#fff}.kv-product-buy{border:1px solid #555;color:#fff;background:#111}
      .kv-product-trust{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:24px;padding:18px 0;border-top:1px solid #333;border-bottom:1px solid #333}.kv-product-trust div{display:grid;gap:7px}.kv-product-trust b{font-size:10px;color:#e11d2e}.kv-product-trust span{font-size:9px;line-height:1.5;color:#aaa}.kv-product-shipping{font-size:11px;line-height:1.8;color:#aaa;margin-top:16px}
      .kv-product-details h2{font-size:clamp(25px,3vw,36px);letter-spacing:-.045em;margin:13px 0}.kv-detail-intro{font-size:13px;line-height:1.8;color:#aaa;max-width:650px}.kv-inside-grid,.kv-how-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:24px}.kv-inside-grid article,.kv-how-grid>div{padding:20px;background:#111;border:1px solid #303030;min-width:0}.kv-inside-grid article>b{font-size:11px;color:#e11d2e}.kv-inside-grid h3{font-size:16px;margin:14px 0 8px}.kv-inside-grid p,.kv-how-grid p{font-size:12px;line-height:1.8;color:#aaa;margin:0}.kv-how-grid b{font-size:9px;letter-spacing:.12em;color:#e11d2e}.kv-how-grid p{margin-top:12px}.kv-product-faq details{border-bottom:1px solid #333;padding:17px 0}.kv-product-faq summary{font-size:13px;font-weight:700;cursor:pointer}.kv-product-faq details p{font-size:12px;line-height:1.8;color:#aaa}.kv-founder-cards,.kv-about-values,.kv-contact-cards,.kv-contact-topics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}.kv-founder-cards article,.kv-about-values article,.kv-contact-topics article,.kv-contact-cards a{display:block;min-width:0;padding:20px;background:#111;border:1px solid #303030;color:#f5f5f5;text-decoration:none}.kv-founder-cards span,.kv-about-values b,.kv-contact-cards span,.kv-contact-topics b{font-size:9px;letter-spacing:.14em;color:#e11d2e;font-weight:800}.kv-founder-cards h3,.kv-about-values h3{font-size:16px;margin:14px 0 8px}.kv-founder-cards p,.kv-about-values p,.kv-contact-topics p{font-size:12px;line-height:1.75;color:#aaa;margin:0}.kv-contact-cards a{display:flex;flex-direction:column;gap:10px}.kv-contact-cards b{font-size:14px;overflow-wrap:anywhere}.kv-contact-cards small{font-size:11px;color:#aaa}.kv-contact-topics{grid-template-columns:repeat(3,minmax(0,1fr))}.kv-contact-page,.kv-about-page{display:grid;gap:18px}@media(max-width:760px){.kv-founder-cards,.kv-about-values,.kv-contact-cards,.kv-contact-topics{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.kv-founder-cards article,.kv-about-values article,.kv-contact-topics article,.kv-contact-cards a{padding:15px}}@media(max-width:420px){.kv-founder-cards,.kv-about-values,.kv-contact-cards,.kv-contact-topics{grid-template-columns:repeat(2,minmax(0,1fr))}.kv-founder-cards article,.kv-about-values article,.kv-contact-topics article,.kv-contact-cards a{padding:12px}.kv-contact-cards b{font-size:12px}}.kv-info-reveal{opacity:0;transform:translateY(22px);filter:blur(2px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1),filter .7s cubic-bezier(.22,1,.36,1)}.kv-info-reveal.kv-info-in-view{opacity:1;transform:translateY(0);filter:blur(0)}
      @keyframes kvBottleFloat{0%,100%{transform:translate(-40px,-5px)}50%{transform:translate(-40px,-13px)}}
      @media(max-width:900px){.kv-product-layout{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.kv-product-stage{height:320px}}
      @media(max-width:760px){.kv-product-page{gap:14px}.kv-product-layout{grid-template-columns:minmax(0,1fr)!important;gap:12px}.kv-product-gallery{padding:10px!important}.kv-product-stage{height:310px}.kv-product-bottle{transform:translate(-32px,-3px) scale(.88)}.kv-product-brush{transform:rotate(-20deg) translate(54px,66px) scale(.9)}.kv-product-cloth{right:7%;bottom:14%;width:94px;height:62px}.kv-product-summary{padding:21px!important}.kv-product-title{font-size:34px!important}.kv-product-price strong{font-size:38px}.kv-product-trust{gap:6px}.kv-product-trust span{font-size:8px}.kv-product-details{padding:21px!important}.kv-inside-grid,.kv-how-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.kv-inside-grid article,.kv-how-grid>div{padding:17px}}
      @media(max-width:420px){.kv-inside-grid,.kv-how-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}.kv-inside-grid article,.kv-how-grid>div{padding:13px!important}.kv-inside-grid h3{font-size:13px!important}.kv-inside-grid p,.kv-how-grid p{font-size:11px!important;line-height:1.65!important}.kv-product-stage{height:270px}.kv-product-title{font-size:31px!important}.kv-product-trust{grid-template-columns:1fr;gap:10px}.kv-product-trust div{grid-template-columns:24px 1fr;align-items:center}.kv-product-trust span{font-size:10px}}
      @media(prefers-reduced-motion:reduce){.kv-product-bottle{animation:none!important}}
    @keyframes kvInfoEnter{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}} main.kv-info-page{overflow-x:hidden!important} main.kv-info-page>div{width:100%;min-width:0} main.kv-info-page header{gap:14px!important} main.kv-info-page header nav{row-gap:12px!important} main.kv-info-page section{min-width:0;animation:kvInfoEnter .65s cubic-bezier(.22,1,.36,1) both} main.kv-info-page input{max-width:100%;min-width:0} main.kv-info-page a,main.kv-info-page p{overflow-wrap:anywhere} @media(max-width:760px){main.kv-info-page{padding:24px 18px!important}main.kv-info-page>div>div{margin:42px auto!important}main.kv-info-page header{align-items:flex-start!important}main.kv-info-page header nav{display:flex!important;width:100%;gap:12px 16px!important;font-size:9px!important;flex-wrap:nowrap!important;overflow-x:auto!important;white-space:nowrap!important;padding-bottom:8px!important;scrollbar-width:none} main.kv-info-page header nav a{flex:0 0 auto}main.kv-info-page section[style*=grid-template-columns]{grid-template-columns:1fr!important}main.kv-info-page section{padding:20px!important}main.kv-info-page h1{font-size:clamp(38px,11vw,58px)!important;overflow-wrap:anywhere}main.kv-info-page input{font-size:16px!important}main.kv-info-page footer{display:grid!important;gap:14px!important;line-height:1.8}} @media(max-width:420px){main.kv-info-page header nav{gap:10px 12px!important}main.kv-info-page{padding-left:14px!important;padding-right:14px!important}} @media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}} @keyframes kvPageEnter{from{opacity:0;transform:translateY(14px);filter:blur(2px)}to{opacity:1;transform:translateY(0);filter:blur(0)}} @keyframes kvPageExit{to{opacity:0;transform:translateY(-8px)}} ::view-transition-old(root){animation:kvPageExit .2s ease both} ::view-transition-new(root){animation:kvPageEnter .38s cubic-bezier(.22,1,.36,1) both} .kv-info-page{animation:kvPageEnter .42s cubic-bezier(.22,1,.36,1) both}
@media(max-width:760px){
main.kv-info-page{padding:20px 16px!important}
main.kv-info-page .kv-info-content{margin:28px auto!important}
main.kv-info-page header nav{font-size:11px!important;gap:14px!important}
main.kv-info-page h1{font-size:clamp(34px,9vw,46px)!important;line-height:1.05!important}
main.kv-info-page p{font-size:14px!important;line-height:1.75!important}
main.kv-info-page .kv-cart-layout{grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
main.kv-info-page .kv-product-layout{grid-template-columns:minmax(0,1fr)!important}
main.kv-info-page .kv-product-stage{height:clamp(250px,72vw,320px)!important}
main.kv-info-page .kv-product-summary,main.kv-info-page .kv-product-details{padding:18px!important}
main.kv-info-page .kv-product-title{font-size:clamp(29px,8vw,36px)!important}
main.kv-info-page .kv-product-subtitle,main.kv-info-page .kv-detail-intro{font-size:14px!important}
main.kv-info-page .kv-product-price strong{font-size:36px!important}
main.kv-info-page .kv-product-offer{font-size:11px!important;line-height:1.5!important}
main.kv-info-page .kv-product-add,main.kv-info-page .kv-product-buy{font-size:12px!important;min-height:50px}
main.kv-info-page .kv-product-trust span{font-size:12px!important}
main.kv-info-page .kv-inside-grid,main.kv-info-page .kv-how-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
main.kv-info-page .kv-inside-grid article,main.kv-info-page .kv-how-grid>div{padding:14px!important}
main.kv-info-page .kv-inside-grid h3{font-size:15px!important}
main.kv-info-page .kv-inside-grid p,main.kv-info-page .kv-how-grid p{font-size:13px!important;line-height:1.65!important}
main.kv-info-page .kv-product-faq summary{font-size:14px!important;line-height:1.5}
main.kv-info-page .kv-product-faq details p{font-size:13px!important}
main.kv-info-page .kv-founder-cards,main.kv-info-page .kv-about-values,main.kv-info-page .kv-contact-cards,main.kv-info-page .kv-contact-topics{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
main.kv-info-page .kv-founder-cards p,main.kv-info-page .kv-about-values p,main.kv-info-page .kv-contact-topics p{font-size:13px!important;line-height:1.65!important}
main.kv-info-page .kv-contact-cards b{font-size:13px!important}
main.kv-info-page button,main.kv-info-page input{font-size:16px!important}
}
@media(max-width:380px){
main.kv-info-page{padding-left:12px!important;padding-right:12px!important}
main.kv-info-page .kv-inside-grid,main.kv-info-page .kv-how-grid,main.kv-info-page .kv-founder-cards,main.kv-info-page .kv-about-values,main.kv-info-page .kv-contact-cards,main.kv-info-page .kv-contact-topics{grid-template-columns:minmax(0,1fr)!important}
main.kv-info-page .kv-product-trust{grid-template-columns:minmax(0,1fr)!important}
main.kv-info-page .kv-product-trust div{grid-template-columns:28px 1fr;align-items:center}
}@media(max-width:760px){
main.kv-info-page{padding:20px 16px!important}
main.kv-info-page .kv-info-content{margin:28px auto!important}
main.kv-info-page header nav{font-size:11px!important;gap:14px!important}
main.kv-info-page h1{font-size:clamp(34px,9vw,46px)!important;line-height:1.05!important}
main.kv-info-page p{font-size:14px!important;line-height:1.75!important}
main.kv-info-page .kv-cart-layout{grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
main.kv-info-page .kv-product-layout{grid-template-columns:minmax(0,1fr)!important}
main.kv-info-page .kv-product-stage{height:clamp(250px,72vw,320px)!important}
main.kv-info-page .kv-product-summary,main.kv-info-page .kv-product-details{padding:18px!important}
main.kv-info-page .kv-product-title{font-size:clamp(29px,8vw,36px)!important}
main.kv-info-page .kv-product-subtitle,main.kv-info-page .kv-detail-intro{font-size:14px!important}
main.kv-info-page .kv-product-price strong{font-size:36px!important}
main.kv-info-page .kv-product-offer{font-size:11px!important;line-height:1.5!important}
main.kv-info-page .kv-product-add,main.kv-info-page .kv-product-buy{font-size:12px!important;min-height:50px}
main.kv-info-page .kv-product-trust span{font-size:12px!important}
main.kv-info-page .kv-inside-grid,main.kv-info-page .kv-how-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
main.kv-info-page .kv-inside-grid article,main.kv-info-page .kv-how-grid>div{padding:14px!important}
main.kv-info-page .kv-inside-grid h3{font-size:15px!important}
main.kv-info-page .kv-inside-grid p,main.kv-info-page .kv-how-grid p{font-size:13px!important;line-height:1.65!important}
main.kv-info-page .kv-product-faq summary{font-size:14px!important;line-height:1.5}
main.kv-info-page .kv-product-faq details p{font-size:13px!important}
main.kv-info-page .kv-founder-cards,main.kv-info-page .kv-about-values,main.kv-info-page .kv-contact-cards,main.kv-info-page .kv-contact-topics{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
main.kv-info-page .kv-founder-cards p,main.kv-info-page .kv-about-values p,main.kv-info-page .kv-contact-topics p{font-size:13px!important;line-height:1.65!important}
main.kv-info-page .kv-contact-cards b{font-size:13px!important}
main.kv-info-page button,main.kv-info-page input{font-size:16px!important}
}
@media(max-width:380px){
main.kv-info-page{padding-left:12px!important;padding-right:12px!important}
main.kv-info-page .kv-inside-grid,main.kv-info-page .kv-how-grid,main.kv-info-page .kv-founder-cards,main.kv-info-page .kv-about-values,main.kv-info-page .kv-contact-cards,main.kv-info-page .kv-contact-topics{grid-template-columns:minmax(0,1fr)!important}
main.kv-info-page .kv-product-trust{grid-template-columns:minmax(0,1fr)!important}
main.kv-info-page .kv-product-trust div{grid-template-columns:28px 1fr;align-items:center}
}
@media(max-width:760px){
 main.kv-info-page{padding:20px 16px!important}
 main.kv-info-page .kv-info-content{margin:28px auto!important}
 main.kv-info-page header{gap:12px!important}
 main.kv-info-page header nav{font-size:11px!important;gap:14px!important}
 main.kv-info-page h1{font-size:clamp(34px,9vw,46px)!important;line-height:1.05!important}
 main.kv-info-page p{font-size:14px!important;line-height:1.75!important}
 main.kv-info-page .kv-cart-layout{grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
 main.kv-info-page .kv-product-layout{grid-template-columns:minmax(0,1fr)!important}
 main.kv-info-page .kv-product-stage{height:clamp(250px,72vw,320px)!important}
 main.kv-info-page .kv-product-summary,main.kv-info-page .kv-product-details{padding:18px!important}
 main.kv-info-page .kv-product-title{font-size:clamp(29px,8vw,36px)!important}
 main.kv-info-page .kv-product-subtitle,main.kv-info-page .kv-detail-intro{font-size:14px!important}
 main.kv-info-page .kv-product-price strong{font-size:36px!important}
 main.kv-info-page .kv-product-offer{font-size:11px!important;line-height:1.5!important}
 main.kv-info-page .kv-product-add,main.kv-info-page .kv-product-buy{font-size:12px!important;min-height:50px}
 main.kv-info-page .kv-product-trust span{font-size:12px!important}
 main.kv-info-page .kv-inside-grid,main.kv-info-page .kv-how-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
 main.kv-info-page .kv-inside-grid article,main.kv-info-page .kv-how-grid>div{padding:14px!important}
 main.kv-info-page .kv-inside-grid h3{font-size:15px!important}
 main.kv-info-page .kv-inside-grid p,main.kv-info-page .kv-how-grid p{font-size:13px!important;line-height:1.65!important}
 main.kv-info-page .kv-product-faq summary{font-size:14px!important;line-height:1.5}
 main.kv-info-page .kv-product-faq details p{font-size:13px!important}
 main.kv-info-page .kv-founder-cards,main.kv-info-page .kv-about-values,main.kv-info-page .kv-contact-cards,main.kv-info-page .kv-contact-topics{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
 main.kv-info-page .kv-founder-cards p,main.kv-info-page .kv-about-values p,main.kv-info-page .kv-contact-topics p{font-size:13px!important;line-height:1.65!important}
 main.kv-info-page .kv-contact-cards b{font-size:13px!important}
 main.kv-info-page button,main.kv-info-page input{font-size:16px!important}
}
@media(max-width:380px){
 main.kv-info-page{padding-left:12px!important;padding-right:12px!important}
 main.kv-info-page .kv-inside-grid,main.kv-info-page .kv-how-grid,main.kv-info-page .kv-founder-cards,main.kv-info-page .kv-about-values,main.kv-info-page .kv-contact-cards,main.kv-info-page .kv-contact-topics{grid-template-columns:minmax(0,1fr)!important}
 main.kv-info-page .kv-product-trust{grid-template-columns:minmax(0,1fr)!important}
 main.kv-info-page .kv-product-trust div{grid-template-columns:28px 1fr;align-items:center}
}
 
/* KRELVEN MOBILE APP LAYOUT — intentionally independent of desktop */
@media(max-width:760px){
 main.kv-info-page{padding:14px 12px 90px!important;background:#090909!important}
 main.kv-info-page>div{max-width:100%!important}
 main.kv-info-page header{position:sticky;top:0;z-index:30;background:rgba(9,9,9,.96);backdrop-filter:blur(14px);padding:12px 2px!important;border-bottom:1px solid #292929;flex-wrap:nowrap!important}
 main.kv-info-page header>a{font-size:17px!important;letter-spacing:.16em!important}
 main.kv-info-page header nav{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;white-space:nowrap;max-width:68%;gap:13px!important;scrollbar-width:none}
 main.kv-info-page header nav::-webkit-scrollbar{display:none}
 main.kv-info-page .kv-info-content{max-width:none!important;margin:22px 0 34px!important}
 main.kv-info-page .kv-info-content>div:first-child{font-size:9px!important}
 main.kv-info-page .kv-info-content>h1{font-size:32px!important;line-height:1.02!important;margin:10px 0 18px!important}
 /* Product top: side-by-side app card, not desktop squeezed into a vertical stack */
 main.kv-info-page .kv-product-layout{display:grid!important;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr)!important;gap:9px!important;align-items:stretch!important}
 main.kv-info-page .kv-product-gallery{padding:8px!important;min-width:0!important;display:flex;flex-direction:column;justify-content:space-between;border-radius:12px}
 main.kv-info-page .kv-product-stage{height:230px!important;min-height:230px!important;border-radius:9px;overflow:hidden}
 main.kv-info-page .kv-product-bottle{transform:scale(.76)!important;transform-origin:center bottom}
 main.kv-info-page .kv-product-brush{transform:scale(.72) rotate(-18deg)!important}
 main.kv-info-page .kv-product-cloth{transform:scale(.72)!important}
 main.kv-info-page .kv-product-stage-label{font-size:7px!important;letter-spacing:.12em!important}
 main.kv-info-page .kv-product-thumbs{gap:4px!important;margin-top:7px!important}
 main.kv-info-page .kv-thumb{min-width:0!important;padding:6px 2px!important}
 main.kv-info-page .kv-thumb small{font-size:6px!important;letter-spacing:0!important}
 main.kv-info-page .kv-product-summary{min-width:0!important;padding:12px 10px!important;border-radius:12px;display:flex;flex-direction:column;justify-content:center}
 main.kv-info-page .kv-product-eyebrow{font-size:8px!important;letter-spacing:.1em!important;line-height:1.5}
 main.kv-info-page .kv-product-title{font-size:clamp(19px,5.6vw,25px)!important;line-height:1.02!important;letter-spacing:-.045em!important;margin:9px 0!important}
 main.kv-info-page .kv-product-subtitle{font-size:11px!important;line-height:1.5!important}
 main.kv-info-page .kv-product-price{display:flex;align-items:baseline;gap:6px!important;flex-wrap:wrap}
 main.kv-info-page .kv-product-price strong{font-size:27px!important}
 main.kv-info-page .kv-product-price del{font-size:11px!important}
 main.kv-info-page .kv-product-price span{font-size:7px!important;letter-spacing:.05em!important}
 main.kv-info-page .kv-product-offer{font-size:8px!important;line-height:1.45!important;padding:7px 6px!important;margin:8px 0!important}
 main.kv-info-page .kv-product-add,main.kv-info-page .kv-product-buy{font-size:8px!important;letter-spacing:.06em!important;padding:12px 7px!important;min-height:42px!important;line-height:1.25}
 main.kv-info-page .kv-product-trust{display:grid!important;grid-template-columns:1fr!important;gap:6px!important;margin-top:12px!important}
 main.kv-info-page .kv-product-trust>div{display:flex!important;align-items:center;gap:7px!important}
 main.kv-info-page .kv-product-trust b{font-size:9px!important}
 main.kv-info-page .kv-product-trust span{font-size:9px!important}
 main.kv-info-page .kv-product-shipping{font-size:9px!important;line-height:1.45!important;margin-top:8px!important}
 /* Long-form details become compact app cards in paired columns */
 main.kv-info-page .kv-product-details{padding:15px 12px!important;margin-top:12px!important;border-radius:12px}
 main.kv-info-page .kv-product-details h2{font-size:22px!important;line-height:1.08!important;margin:8px 0 12px!important}
 main.kv-info-page .kv-detail-intro{font-size:12px!important;line-height:1.6!important}
 main.kv-info-page .kv-inside-grid,main.kv-info-page .kv-how-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
 main.kv-info-page .kv-inside-grid article,main.kv-info-page .kv-how-grid>div{min-width:0!important;padding:11px 9px!important;border-radius:9px;background:#111!important;border:1px solid #303030}
 main.kv-info-page .kv-inside-grid article:last-child,main.kv-info-page .kv-how-grid>div:last-child{grid-column:1/-1}
 main.kv-info-page .kv-inside-grid h3{font-size:12px!important;line-height:1.25!important}
 main.kv-info-page .kv-inside-grid p,main.kv-info-page .kv-how-grid p{font-size:11px!important;line-height:1.55!important}
 main.kv-info-page .kv-how-grid b{font-size:9px!important;letter-spacing:.06em}
 main.kv-info-page .kv-product-faq details{padding:12px 2px!important}
 main.kv-info-page .kv-product-faq summary{font-size:12px!important;line-height:1.4}
 main.kv-info-page .kv-product-faq details p{font-size:11px!important;line-height:1.6!important}
 /* Cart and information panels use a native mobile app split layout */
 main.kv-info-page .kv-cart-layout{display:grid!important;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)!important;gap:9px!important;align-items:start}
 main.kv-info-page .kv-cart-layout>section,main.kv-info-page .kv-cart-layout>aside{min-width:0!important;padding:12px!important;border-radius:12px}
 main.kv-info-page .kv-cart-layout>section h2{font-size:17px!important;line-height:1.15}
 main.kv-info-page .kv-cart-layout>section p,main.kv-info-page .kv-cart-layout>section li{font-size:10px!important;line-height:1.55!important}
 main.kv-info-page .kv-cart-layout>aside>div:nth-child(2){font-size:29px!important}
 main.kv-info-page .kv-cart-layout>aside p{font-size:10px!important;line-height:1.5!important}
 main.kv-info-page .kv-cart-layout>aside a{font-size:8px!important;padding:12px 7px!important}
 main.kv-info-page .kv-founder-cards,main.kv-info-page .kv-about-values,main.kv-info-page .kv-contact-cards,main.kv-info-page .kv-contact-topics{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
 main.kv-info-page .kv-founder-cards>*,main.kv-info-page .kv-about-values>*,main.kv-info-page .kv-contact-cards>*,main.kv-info-page .kv-contact-topics>*{min-width:0!important;padding:12px!important}
 main.kv-info-page button{min-height:42px}
}
@media(max-width:380px){
 main.kv-info-page .kv-product-layout{grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr)!important;gap:7px!important}
 main.kv-info-page .kv-product-stage{height:205px!important;min-height:205px!important}
 main.kv-info-page .kv-product-summary{padding:10px 8px!important}
 main.kv-info-page .kv-product-title{font-size:19px!important}
 main.kv-info-page .kv-product-add,main.kv-info-page .kv-product-buy{font-size:7px!important}
 main.kv-info-page .kv-cart-layout{grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr)!important}
}


@media(max-width:760px){
main.kv-info-page .kv-product-subtitle{font-size:12px!important}
main.kv-info-page .kv-product-price span{font-size:9px!important}
main.kv-info-page .kv-product-offer{font-size:10px!important}
main.kv-info-page .kv-product-add,main.kv-info-page .kv-product-buy{font-size:10px!important;line-height:1.35}
main.kv-info-page .kv-product-trust span{font-size:11px!important}
main.kv-info-page .kv-product-shipping{font-size:11px!important}
main.kv-info-page .kv-inside-grid p,main.kv-info-page .kv-how-grid p{font-size:12px!important}
main.kv-info-page .kv-how-grid b{font-size:10px!important}
main.kv-info-page .kv-product-faq summary{font-size:13px!important}
main.kv-info-page .kv-product-faq details p{font-size:12px!important}
main.kv-info-page .kv-cart-layout>section p,main.kv-info-page .kv-cart-layout>section li,main.kv-info-page .kv-cart-layout>aside p{font-size:12px!important}
main.kv-info-page .kv-cart-layout>aside a{font-size:10px!important}
}
@media(max-width:380px){main.kv-info-page .kv-product-add,main.kv-info-page .kv-product-buy{font-size:9px!important}}
@media(prefers-reduced-motion:reduce){.kv-info-page{animation:none!important}}
.kv-mobileNav{display:none}
@media(min-width:761px){main.kv-info-page header .kv-mobileNav{display:none!important}}
@media(max-width:760px){
 main.kv-info-page header nav.kv-desktopNav{display:none!important}
 main.kv-info-page header .kv-mobileNav{display:block!important;position:relative;margin-left:auto;flex:0 0 auto}
 main.kv-info-page header .kv-mobileNav summary{list-style:none;display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid #444;color:#fff;font-size:9px;font-weight:900;letter-spacing:.14em;cursor:pointer;min-height:38px;box-sizing:border-box}
 main.kv-info-page header .kv-mobileNav summary::-webkit-details-marker{display:none}
 main.kv-info-page header .kv-mobileNav nav{position:absolute;top:calc(100% + 12px);right:0;z-index:60;min-width:190px;max-width:250px;display:grid!important;gap:0!important;padding:8px 14px!important;background:#101010;border:1px solid #333;box-shadow:0 18px 40px rgba(0,0,0,.55);overflow:visible!important;white-space:normal!important}
 main.kv-info-page header .kv-mobileNav:not([open]) nav{display:none!important}
 main.kv-info-page header .kv-mobileNav nav a{display:block;flex:none!important;padding:13px 2px;border-bottom:1px solid #2a2a2a;color:#f5f5f5!important;text-decoration:none;font-size:10px;font-weight:800;letter-spacing:.13em}
 main.kv-info-page .kv-product-layout{grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
 main.kv-info-page .kv-product-gallery{padding:12px!important}
 main.kv-info-page .kv-product-stage{height:300px!important;min-height:300px!important}
 main.kv-info-page .kv-product-summary{padding:20px!important}
 main.kv-info-page .kv-product-title{font-size:clamp(28px,8vw,36px)!important}
 main.kv-info-page .kv-product-add,main.kv-info-page .kv-product-buy{font-size:10px!important;padding:15px!important}
 main.kv-info-page .kv-cart-layout{grid-template-columns:minmax(0,1fr)!important;gap:14px!important}
 main.kv-info-page .kv-cart-layout>section,main.kv-info-page .kv-cart-layout>aside{padding:18px!important}
 main.kv-info-page .kv-cart-layout>section h2{font-size:22px!important}
 main.kv-info-page .kv-cart-layout>section p,main.kv-info-page .kv-cart-layout>section li,main.kv-info-page .kv-cart-layout>aside p{font-size:13px!important;line-height:1.7!important}
 main.kv-info-page .kv-cart-layout>aside a{font-size:10px!important;padding:14px!important}
 main.kv-info-page header .kv-mobileNav[open] nav{animation:kvMobileMenuIn .22s ease both}
}
@keyframes kvMobileMenuIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:420px){main.kv-info-page .kv-contact-cards{grid-template-columns:minmax(0,1fr)!important}main.kv-info-page .kv-contact-cards a{padding:16px!important}main.kv-info-page .kv-contact-cards b{font-size:14px!important;overflow-wrap:anywhere;word-break:break-word}}
@media(max-width:420px){
 main.kv-info-page .kv-product-stage{height:auto!important;min-height:0!important;aspect-ratio:896 / 1152!important;overflow:hidden}
 main.kv-info-page .kv-product-stage>img{width:100%!important;height:100%!important;object-fit:contain!important;object-position:center!important;transform:none!important}
 main.kv-info-page .kv-cart-layout{grid-template-columns:minmax(0,1fr)!important}
}`}</style>
    </div>
  </main>
}
