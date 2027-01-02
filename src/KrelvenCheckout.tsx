import * as React from "react"

const ENDPOINT = "https://eqyupmylqwyinuvqtpoh.supabase.co/functions/v1/krelven-checkout"
const PUBLIC_KEY = "sb_publishable_4VxjWI9pcgQH3_NgZNrbbg_LbSiDJvq"

const DEFAULT_UPI_QR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXIAAAFyCAIAAABnRsZeAAAG/0lEQVR4nO3cu44kNxQFQbUw///LLVfGohwml5c1Ef5O9WsTNA74+X6//wB0/j39AoC3kRUgJitATFaAmKwAMVkBYrICxGQFiMkKEJMVICYrQExWgJisADFZAWKyAsRkBYjJChCTFSAmK0BMVoCYrAAxWQFisgLEZAWIyQoQkxUgJitATFaAmKwAMVkBYrICxGQFiMkKEJMVICYrQExWgJisADFZAWKyAsR+Tj348/mcevQm3+/3yHNXPsl9r/n5Vc18rt9kxWkFiMkKEJMVICYrQExWgJisADFZAWKyAsRkBYgdW9k+O7UOfLaywty3hZ25WF15VacWus/e95vcx2kFiMkKEJMVICYrQExWgJisADFZAWKyAsRkBYgNXdk+27csnLngnHlb7bNTC91T3vebXOG0AsRkBYjJChCTFSAmK0BMVoCYrAAxWQFisgLErlzZvs++jea+tevMm32ZwGkFiMkKEJMVICYrQExWgJisADFZAWKyAsRkBYhZ2f4lM++UXbGywV35NPa9IypOK0BMVoCYrAAxWQFisgLEZAWIyQoQkxUgJitA7MqVrdtM/+/UnnXfPbgrf/mUma/qFKcVICYrQExWgJisADFZAWKyAsRkBYjJChCTFSA2dGX7vvtKV3alp/7tive93/f9JvdxWgFisgLEZAWIyQoQkxUgJitATFaAmKwAMVkBYh93cP4dN65dZ1pZu974fm/ktALEZAWIyQoQkxUgJitATFaAmKwAMVkBYrICxI7dZXvj+vPGpezKza832vd+Z96DO/N/itMKEJMVICYrQExWgJisADFZAWKyAsRkBYjJChA7trI9tQ48tVhdeb/79p0zN6nPZi5W9337Ny6hnVaAmKwAMVkBYrICxGQFiMkKEJMVICYrQExWgNixle2K991IeuOScp99y+CZN/u+79t3WgFisgLEZAWIyQoQkxUgJitATFaAmKwAMVkBYkNXtvu2kvvusn02817Yffbd7frs1H3D+77fGze4TitATFaAmKwAMVkBYrICxGQFiMkKEJMVICYrQGzoyvbUfaX7Fo2nXtXKcvTG9eepu2xPrXtncloBYrICxGQFiMkKEJMVICYrQExWgJisADFZAWKfUwu/U7vDU7eZ3vg5z7x/97fdGnvjftdpBYjJChCTFSAmK0BMVoCYrAAxWQFisgLEZAWIHVvZPju175y54Dx1s+9M7/t+V547k9MKEJMVICYrQExWgJisADFZAWKyAsRkBYjJChD7OfXgmXdwvu8u22c3Lkfft5Rdee7MX53TChCTFSAmK0BMVoCYrAAxWQFisgLEZAWIyQoQG3qX7bN9t7eeuo92xfvu/V2xb3V66i8/m/n/12kFiMkKEJMVICYrQExWgJisADFZAWKyAsRkBYgdW9nO3Cw+m7lofDbz5tf33Sk7k7tsgZeQFSAmK0BMVoCYrAAxWQFisgLEZAWIyQoQ+zn9Av5sZYN74z2pK2behPq+PevMjfXMT9JpBYjJChCTFSAmK0BMVoCYrAAxWQFisgLEZAWIvfAu25XnPpv5qvaZ+dt4trLufd+/PcVpBYjJChCTFSAmK0BMVoCYrAAxWQFisgLEZAWIXbmyvXGhu2LlHc38nE/95RvN3NE+c1oBYrICxGQFiMkKEJMVICYrQExWgJisADFZAWLHVra/zb6164p9z535l08tsE99Gqc4rQAxWQFisgLEZAWIyQoQkxUgJitATFaAmKwAsZ9TD/5td47OvDX22fu2v89OLXRnLmVXOK0AMVkBYrICxGQFiMkKEJMVICYrQExWgJisALFjK9tnM3eHN+5K9y10V/7yzO935k23N3JaAWKyAsRkBYjJChCTFSAmK0BMVoCYrAAxWQFiQ1e2z06tXfc5dT/rb3Pjp3HjQtdpBYjJChCTFSAmK0BMVoCYrAAxWQFisgLEZAWIXbmy/W1Wbrrdd0vujYvVZ/s+5xUzX9UzpxUgJitATFaAmKwAMVkBYrICxGQFiMkKEJMVIGZle4F9S8p9G9yZZu6Vb9zRPnNaAWKyAsRkBYjJChCTFSAmK0BMVoCYrAAxWQFiV65sZy4LV6zsLN2x+nfs2xzvW/e6yxZ4CVkBYrICxGQFiMkKEJMVICYrQExWgJisALGhK9v33aJ66q7TfSvMU9vQmTfOPtv3e565V3ZaAWKyAsRkBYjJChCTFSAmK0BMVoCYrAAxWQFin5krPeBeTitATFaAmKwAMVkBYrICxGQFiMkKEJMVICYrQExWgJisADFZAWKyAsRkBYjJChCTFSAmK0BMVoCYrAAxWQFisgLEZAWIyQoQkxUgJitATFaAmKwAMVkBYrICxGQFiMkKEJMVICYrQExWgJisADFZAWKyAsRkBYjJChD7D4RKQvAAhLP3AAAAAElFTkSuQmCC"

export default function KrelvenCheckout({ style, upiQrImage = DEFAULT_UPI_QR }) {
  const [form, setForm] = React.useState({ customer_name:"", mobile:"", email:"", address:"", city:"", state:"", pincode:"", quantity:1, website:"" })
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState("")
  const [couponCode, setCouponCode] = React.useState("")
  const [couponApplied, setCouponApplied] = React.useState(false)
  const [couponMessage, setCouponMessage] = React.useState("")
  const [order, setOrder] = React.useState(null)
  const [messageCopied, setMessageCopied] = React.useState(false)
  const paymentUri = order ? (order.payment?.upi_uri || ("upi://pay?pa=herobrine9703@okaxis&pn=KRELVEN&am=" + (order.total_paise / 100).toFixed(2) + "&cu=INR&tn=" + encodeURIComponent("KRELVEN Order " + order.order_number))) : null
  const qrImage = paymentUri ? "https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=" + encodeURIComponent(paymentUri) : null
  const quantityForBill = Number(order?.quantity || 1)
  const subtotalPaise = Number(order?.subtotal_paise || 0)
  const regularSubtotalPaise = (order?.items || []).reduce((sum,item)=>sum+(item.sku==="KRELVEN-KIT"?69900:49900)*Number(item.quantity||0),0)
  const launchDiscountPaise = Math.max(0,regularSubtotalPaise-subtotalPaise)
  const shippingListPaise = 9900
  const shippingChargedPaise = Number(order?.shipping_paise || 0)
  const shippingDiscountPaise = Math.max(0, shippingListPaise - shippingChargedPaise)
  const formatRupees = paise => "₹" + (Number(paise || 0) / 100).toFixed(2)
  const [buttonCelebrating, setButtonCelebrating] = React.useState(false)
  const [cartItems,setCartItems]=React.useState([])
  React.useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem("krelven_cart_items")||"null");if(saved&&typeof saved==="object"){setCartItems(["KRELVEN-KIT","KRELVEN-FOAM"].map(sku=>({sku,quantity:Math.min(5,Math.max(0,Number(saved[sku])||0))})).filter(x=>x.quantity>0))}else{const legacy=Math.min(5,Math.max(0,Number(localStorage.getItem("krelven_cart_qty")||0)));if(legacy)setCartItems([{sku:"KRELVEN-KIT",quantity:legacy}])}}catch{}},[])
  const cartQuantity=cartItems.reduce((sum,item)=>sum+item.quantity,0)
  const cartEstimate=cartItems.reduce((sum,item)=>sum+(item.sku==="KRELVEN-KIT"?599:399)*item.quantity,0)
  const productName=sku=>sku==="KRELVEN-KIT"?"KRELVEN Sneaker Cleaning Kit":"KRELVEN Shoe Cleaner Foam Bottle"
  const productImage=sku=>sku==="KRELVEN-KIT"?"https://framerusercontent.com/images/ILdG97FNmQFaiYbztyDK6oGA.png":"https://framerusercontent.com/images/tDntmUo9U9vwxEl2VH2ofWyhoU8.png"
  const update = (key, value) => setForm(current => ({...current, [key]:value}))
  const field = (label, key, placeholder, type="text", required=true) => (
    <label style={{display:"grid",gap:8,fontSize:12,fontWeight:700,letterSpacing:".04em",color:"#f0f0f0"}}>
      {label}
      <input aria-label={label} required={required} type={type} value={form[key]} placeholder={placeholder}
        onChange={e=>update(key,e.target.value)}
        style={{width:"100%",boxSizing:"border-box",padding:"15px 14px",border:"1px solid #444",borderRadius:4,fontSize:15,outlineColor:"#e11d2e",background:"#171717",color:"#fff"}} />
    </label>
  )
  const submit = async e => {
    e.preventDefault()
    if (busy) return
    if (!cartItems.length) { setError("Your cart is empty. Please add a product before checkout."); return }
    setBusy(true); setError("")
    try {
      const response = await fetch(ENDPOINT, {
        method:"POST",
        headers:{"Content-Type":"application/json","apikey":PUBLIC_KEY},
        body:JSON.stringify({...form,coupon_code:couponApplied?couponCode.trim().toUpperCase():"",items:cartItems})
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data?.error || "We couldn't create your order. Please try again.")
      setButtonCelebrating(true)
      try { localStorage.removeItem("krelven_cart_qty"); localStorage.removeItem("krelven_cart_items") } catch {}
      window.setTimeout(() => setOrder({...data.order, payment:data.payment || null}), 750)
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again.")
    } finally { setBusy(false) }
  }

  return <main className="kv-checkout-page" style={{...style,width:"100%",minHeight:"100vh",background:"#090909",color:"#f5f5f5",fontFamily:"Arial,sans-serif",padding:"clamp(32px,7vw,88px) 6%",boxSizing:"border-box"}}>
    <style>{`@view-transition{navigation:auto}@keyframes kvPageEnter{from{opacity:0;transform:translateY(14px);filter:blur(2px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}@keyframes kvPageExit{to{opacity:0;transform:translateY(-8px)}}::view-transition-old(root){animation:kvPageExit .2s ease both}::view-transition-new(root){animation:kvPageEnter .38s cubic-bezier(.22,1,.36,1) both}.kv-checkout-page{animation:kvPageEnter .42s cubic-bezier(.22,1,.36,1) both}@keyframes kvOrderButtonTap{0%{transform:scale(1)}28%{transform:scale(.96) translateY(2px)}58%{transform:scale(1.035) translateY(-2px)}100%{transform:scale(1) translateY(0)}}@keyframes kvCheckoutEnter{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}@keyframes kvSuccessPop{0%{opacity:0;transform:scale(.55)}65%{opacity:1;transform:scale(1.08)}100%{transform:scale(1)}}@keyframes kvSuccessRing{0%{stroke-dashoffset:160;opacity:0}20%{opacity:1}100%{stroke-dashoffset:0;opacity:1}}@keyframes kvSuccessText{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}.kv-order-button{transition:background .2s ease,box-shadow .2s ease,transform .2s ease}.kv-order-button:active{transform:scale(.97)}.kv-order-button.kv-order-working{animation:kvOrderButtonTap .55s cubic-bezier(.22,1,.36,1) infinite;box-shadow:0 8px 24px rgba(0,0,0,.18)}.kv-checkout-enter{animation:kvCheckoutEnter .75s cubic-bezier(.22,1,.36,1) both}.kv-success-icon{animation:kvSuccessPop .7s cubic-bezier(.22,1,.36,1) both}.kv-success-text{animation:kvSuccessText .65s .18s cubic-bezier(.22,1,.36,1) both}.kv-success-details{animation:kvSuccessText .65s .32s cubic-bezier(.22,1,.36,1) both}@media(prefers-reduced-motion:reduce){.kv-checkout-enter,.kv-success-icon,.kv-success-text,.kv-success-details{animation:none!important}}`}</style>
    <div style={{maxWidth:1080,margin:"0 auto"}}>
      <a href="/" style={{fontWeight:900,letterSpacing:".18em",fontSize:20,textDecoration:"none",color:"#fff",display:"inline-block",padding:"8px 0"}}>KRELVEN</a>
      {order ? <section className="kv-checkout-enter" style={{maxWidth:680,margin:"72px auto",background:"#171717",color:"#f5f5f5",padding:"clamp(24px,5vw,48px)",border:"1px solid #333",boxShadow:"0 24px 70px rgba(0,0,0,.06)"}}>
        <div className="kv-success-icon" style={{width:76,height:76,borderRadius:"50%",background:"#111",color:"#fff",display:"grid",placeItems:"center",marginBottom:26}}><svg viewBox="0 0 48 48" width="38" height="38" fill="none" aria-hidden="true"><path d="M11 25l8 8L37 15" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="45" style={{strokeDashoffset:0}}/></svg></div>
        <div className="kv-success-text" style={{fontSize:11,letterSpacing:".18em",fontWeight:700,color:"#aaa"}}>ORDER REQUEST RECEIVED · PAYMENT PENDING</div>
        <h1 className="kv-success-text" style={{fontSize:"clamp(36px,6vw,58px)",letterSpacing:"-.05em",lineHeight:1.02,margin:"18px 0"}}>Thank you.</h1>
        <p className="kv-success-text" style={{color:"#c7c7c7",lineHeight:1.7}}>Your order request has been recorded. Payment is <b>awaiting manual verification</b>. After paying through your UPI app, return to this page and complete the steps below. Your order is confirmed only after KRELVEN verifies the payment.</p>
        <div className="kv-success-details" style={{background:"#222222",padding:18,margin:"24px 0"}}>
          <div style={{fontSize:11,color:"#aaa",letterSpacing:".12em"}}>ORDER NUMBER</div>
          <strong style={{fontSize:22}}>{order.order_number}</strong>
          <div style={{marginTop:16,fontSize:14}}>Quantity: {order.quantity}</div>
          <div style={{marginTop:8,fontSize:14}}>Total: ₹{(order.total_paise/100).toFixed(2)}</div>
          <div style={{marginTop:8,fontSize:13,color:"#666"}}>{"A flat ₹99 delivery charge applies to this order."}</div>
        </div>
        <section className="kv-success-details" style={{marginTop:22,padding:22,background:"#202020",border:"1px solid #444"}}>
          <div style={{fontSize:11,letterSpacing:".16em",fontWeight:700,color:"#aaa"}}>ORDER BILL / PRICE BREAKDOWN</div>
          {(order.items || []).map(item=><div key={item.sku} style={{display:"flex",justifyContent:"space-between",gap:12,padding:"12px 0",fontSize:14,borderBottom:"1px solid #333"}}><span>{item.product_name} × {item.quantity}</span><b>{formatRupees(item.line_total_paise)}</b></div>)}
          <div style={{display:"flex",justifyContent:"space-between",gap:12,padding:"9px 0",fontSize:14,color:"#bdbdbd"}}><span>Launch offer discount</span><span style={{color:"#9ed6a6"}}>−{formatRupees(launchDiscountPaise)}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",gap:12,padding:"9px 0",fontSize:14}}><span>Shipping charge</span><span>{formatRupees(shippingListPaise)}</span></div>
          {Number(order.coupon_discount_paise||0)>0 && <div style={{display:"flex",justifyContent:"space-between",gap:12,padding:"9px 0",fontSize:14,color:"#9ed6a6"}}><span>Coupon ({order.coupon_code||"FOUNDER100"})</span><span>−{formatRupees(order.coupon_discount_paise)}</span></div>}
          {shippingDiscountPaise > 0 && <div style={{display:"flex",justifyContent:"space-between",gap:12,padding:"9px 0",fontSize:14,color:"#bdbdbd"}}><span>Shipping discount</span><span style={{color:"#9ed6a6"}}>−{formatRupees(shippingDiscountPaise)}</span></div>}
          <div style={{display:"flex",justifyContent:"space-between",gap:12,padding:"9px 0",fontSize:14}}><span>Other charges</span><span>₹0.00</span></div>
          <div style={{display:"flex",justifyContent:"space-between",gap:12,borderTop:"1px solid #555",marginTop:8,paddingTop:16,fontSize:19,fontWeight:800}}><span>Amount payable</span><span>₹{(order.total_paise/100).toFixed(2)}</span></div>
          <p style={{fontSize:11,color:"#aaa",lineHeight:1.6,margin:"12px 0 0"}}>Final amount calculated by KRELVEN checkout. A flat ₹99 delivery charge is added once per order.</p>
        </section>
        <section className="kv-success-details" style={{marginTop:26,padding:22,background:"#171717",border:"1px solid #444"}}><div style={{fontSize:11,letterSpacing:".16em",fontWeight:700,color:"#aaa"}}>UPI PAYMENT</div><h2 style={{fontSize:24,margin:"12px 0"}}>Complete your UPI payment</h2><p style={{fontSize:13,lineHeight:1.7,color:"#c7c7c7"}}>Choose either option below. The UPI app option will open with the exact order amount pre-filled. Your order stays pending until KRELVEN manually verifies payment.</p><a href={paymentUri} style={{display:"block",textAlign:"center",margin:"18px auto 22px",maxWidth:360,background:"#d71920",color:"#fff",padding:"17px 20px",textDecoration:"none",fontSize:12,fontWeight:700,letterSpacing:".08em"}}>PAY ₹{(order.total_paise/100).toFixed(2)} WITH ANY UPI APP ↗</a><div style={{textAlign:"center",fontSize:11,fontWeight:700,letterSpacing:".14em",color:"#aaa",margin:"10px 0"}}>OR SCAN QR CODE</div>{qrImage ? <img src={qrImage} alt="KRELVEN UPI payment QR code" style={{display:"block",width:"min(100%,280px)",height:"auto",margin:"20px auto",background:"#171717",padding:12,border:"1px solid #ddd"}}/> : <div style={{minHeight:220,maxWidth:280,margin:"20px auto",display:"grid",placeItems:"center",background:"#171717",border:"1px dashed #aaa",color:"#aaa",textAlign:"center",padding:20,fontSize:13}}>Preparing your order-specific UPI QR code…</div>}<div style={{marginTop:24,padding:20,background:"#202020",border:"1px solid #444"}}><h3 style={{fontSize:22,margin:"0 0 12px",letterSpacing:"-.03em"}}>What to do next?</h3><ol style={{paddingLeft:20,margin:"0 0 16px",color:"#ddd",fontSize:13,lineHeight:1.85}}><li>Pay the exact total shown above using the UPI app button or scan the QR code.</li><li>After successful payment, take a screenshot of the payment confirmation.</li><li>Tap the Instagram button below, send the copied order message and attach your payment screenshot. No UTR number is required.</li><li>Our team will manually verify the payment. Your order will be confirmed only after verification.</li></ol><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:8}}><div style={{fontSize:11,letterSpacing:".12em",color:"#aaa",fontWeight:800}}>MESSAGE TO SEND</div><button type="button" aria-label="Copy order message" title="Copy message" onClick={async()=>{const message=`Hi KRELVEN! I have completed payment.\nOrder ID: ${order.order_number}\nAmount: ₹${(order.total_paise/100).toFixed(2)}\nI am attaching my payment screenshot.`;try{await navigator.clipboard.writeText(message);setMessageCopied(true);window.setTimeout(()=>setMessageCopied(false),2200);}catch{alert("Copy is not available here. Please select and copy the message manually.");}}} style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,minWidth:42,height:38,padding:"0 11px",background:messageCopied?"#176b3a":"#292929",border:"1px solid #555",borderRadius:5,color:"#fff",cursor:"pointer",fontSize:11,fontWeight:800}}><svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>{messageCopied?"COPIED":"COPY"}</button></div><p style={{fontSize:12,lineHeight:1.75,color:"#f0f0f0",background:"#111",padding:12,overflowWrap:"anywhere",whiteSpace:"pre-line"}}>{`Hi KRELVEN! I have completed payment.\nOrder ID: ${order.order_number}\nAmount: ₹${(order.total_paise/100).toFixed(2)}\nI am attaching my payment screenshot.`}</p><button type="button" onClick={()=>window.open("https://ig.me/m/krelven.official","_blank","noopener,noreferrer")} style={{display:"block",width:"100%",textAlign:"center",marginTop:14,background:"#d71920",color:"#fff",padding:"15px 18px",textDecoration:"none",fontSize:11,fontWeight:800,letterSpacing:".1em",border:0,cursor:"pointer"}}>OPEN INSTAGRAM ↗</button><p style={{fontSize:11,lineHeight:1.6,color:"#aaa",margin:"14px 0 0"}}>UPI ID: <b>herobrine9703@okaxis</b>. The QR is generated for this order with ₹{(order.total_paise/100).toFixed(2)} pre-filled. Never share your UPI PIN or OTP. Payment is not auto-confirmed.</p></div></section>
        <a href="https://instagram.com/krelven.official" target="_blank" rel="noreferrer" style={{display:"inline-block",marginTop:14,background:"#d71920",color:"#fff",padding:"16px 22px",textDecoration:"none",fontSize:11,letterSpacing:".12em"}}>CONTACT KRELVEN ↗</a>
      </section> : <div className="kv-checkout-layout kv-checkout-enter" style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(300px,.72fr)",gap:"clamp(28px,6vw,80px)",alignItems:"start",marginTop:64}}>
        <section>
          <div style={{fontSize:11,letterSpacing:".18em",fontWeight:700,color:"#aaa"}}>KRELVEN / CHECKOUT</div>
          <h1 style={{fontSize:"clamp(40px,6vw,68px)",letterSpacing:"-.06em",lineHeight:.98,margin:"18px 0 14px"}}>Your order.<br/>Your next step.</h1>
          <p style={{color:"#aaa",lineHeight:1.7,marginBottom:32}}>Enter your delivery details for all products in your cart. No payment is taken on this page.</p>
          <form onSubmit={submit} style={{display:"grid",gap:18}}>
            {field("FULL NAME","customer_name","Your name")}
            <div className="kv-checkout-pair" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {field("MOBILE NUMBER","mobile","10-digit number","tel")}
              {field("EMAIL (OPTIONAL)","email","you@example.com","email",false)}
            </div>
            {field("DELIVERY ADDRESS","address","House, street, area")}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {field("CITY","city","City")}
              {field("STATE","state","State")}
            </div>
            {field("PIN CODE","pincode","6-digit PIN","text")}
            <div style={{padding:14,background:"#171717",border:"1px solid #333",fontSize:13,color:"#ccc"}}>Cart quantity: <b>{cartQuantity}</b> items. Change quantities from your cart before checkout.</div>
            <label style={{position:"absolute",left:"-10000px",width:1,height:1,overflow:"hidden"}}>Website
              <input tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>update("website",e.target.value)}/>
            </label>
            {error && <div role="alert" style={{padding:14,background:"#fff0ef",color:"#a21b13",fontSize:13}}>{error}</div>}
            <button className={"kv-order-button"+(busy?" kv-order-working":"")} type="submit" disabled={busy} style={{marginTop:6,padding:19,background:buttonCelebrating?"#202820":"#d71920",color:"#fff",border:0,fontSize:12,fontWeight:700,letterSpacing:".14em",cursor:busy?"wait":"pointer",opacity:busy?.88:1,boxShadow:busy?"0 10px 28px rgba(0,0,0,.14)":"none"}}>{buttonCelebrating?"ORDER RECEIVED 😊":busy?"PLACING YOUR ORDER…":"PLACE ORDER REQUEST →"}</button>
            <p style={{fontSize:11,color:"#888",lineHeight:1.6}}>By continuing, you confirm that your delivery details are accurate. Your order remains pending until KRELVEN verifies the next steps.</p>
          </form>
        </section>
        <aside className="kv-checkout-aside" style={{background:"#171717",color:"#f5f5f5",padding:"clamp(22px,4vw,36px)",border:"1px solid #333",position:"sticky",top:24}}>
          <div style={{fontSize:11,letterSpacing:".18em",fontWeight:700,color:"#aaa"}}>YOUR ORDER</div>
          <div style={{marginTop:22,padding:18,background:"#202020",border:"1px solid #444",borderRadius:6}}><div style={{fontSize:15,fontWeight:800,letterSpacing:".04em",marginBottom:8,color:"#fff"}}>APPLY COUPON CODE</div><div style={{fontSize:12,lineHeight:1.5,color:"#aaa",marginBottom:14}}>Enter your coupon code below to get your discount.</div><input aria-label="Coupon code" value={couponCode} onChange={e=>{setCouponCode(e.target.value.toUpperCase());setCouponApplied(false);setCouponMessage("")}} placeholder="Enter coupon code (e.g. FOUNDER100)" style={{display:"block",width:"100%",boxSizing:"border-box",padding:"15px 14px",border:couponApplied?"1px solid #55b879":"1px solid #666",borderRadius:4,background:"#111",color:"#fff",fontSize:15,letterSpacing:".06em",minHeight:50,transition:"border .2s ease"}}/><button type="button" onClick={()=>{const code=couponCode.trim().toUpperCase();if(code==="FOUNDER100"||code==="FOUNDER200"){const hasKit=cartItems.some(item=>item.sku==="KRELVEN-KIT"&&item.quantity>0);const hasTwoBottles=cartItems.some(item=>item.sku==="KRELVEN-FOAM"&&item.quantity>=2);if(code==="FOUNDER200"&&!hasKit&&!hasTwoBottles){setCouponApplied(false);setCouponMessage("✕ FOUNDER200 is valid on the Sneaker Cleaning Kit or when you buy at least 2 Foam Bottles.");try{navigator.vibrate?.([35,45,35])}catch{}return}const discount=code==="FOUNDER100"?100:200;setCouponCode(code);setCouponApplied(true);setCouponMessage(code==="FOUNDER200"?"✓ SUCCESS! ₹200 OFF applied. Valid for the Kit or 2+ Foam Bottles.":"✓ SUCCESS! ₹100 OFF applied to your order.");try{navigator.vibrate?.(65)}catch{}}else{setCouponApplied(false);setCouponMessage("✕ Invalid coupon code. Please check and try again.");try{navigator.vibrate?.([35,45,35])}catch{}}}} style={{display:"block",width:"100%",marginTop:12,padding:"13px 16px",minHeight:48,borderRadius:4,background:couponApplied?"#176b3a":"#d71920",color:"#fff",border:0,fontWeight:800,fontSize:12,letterSpacing:".1em",cursor:"pointer",boxShadow:couponApplied?"0 0 0 2px rgba(85,184,121,.25)":"0 5px 16px rgba(215,25,32,.18)",transition:"background .2s ease,box-shadow .2s ease"}}>{couponApplied?"✓ COUPON APPLIED":"APPLY COUPON"}</button>{couponMessage&&<div role="status" aria-live="polite" style={{marginTop:12,padding:"12px 13px",borderRadius:4,border:couponApplied?"1px solid #286d43":"1px solid #733737",background:couponApplied?"rgba(23,107,58,.16)":"rgba(160,35,35,.12)",fontSize:13,lineHeight:1.55,fontWeight:700,color:couponApplied?"#a7e8ba":"#ffaaaa"}}>{couponMessage}</div>}<div style={{display:"grid",gap:8,marginTop:12}}><div style={{fontSize:10,fontWeight:800,letterSpacing:".12em",color:"#aaa"}}>AVAILABLE COUPONS</div><div style={{display:"flex",justifyContent:"space-between",gap:10,padding:"10px 12px",background:"#171717",border:"1px solid #3b3b3b",borderRadius:4,fontSize:12}}><span style={{fontWeight:800,letterSpacing:".06em"}}>FOUNDER100</span><span style={{color:"#9ed6a6",fontWeight:800}}>₹100 OFF</span></div><div style={{display:"flex",justifyContent:"space-between",gap:10,padding:"10px 12px",background:"#171717",border:"1px solid #3b3b3b",borderRadius:4,fontSize:12}}><span style={{fontWeight:800,letterSpacing:".06em"}}>FOUNDER200</span><span style={{color:"#9ed6a6",fontWeight:800}}>₹200 OFF</span></div><div style={{fontSize:11,color:"#999",lineHeight:1.5}}>FOUNDER100: ₹100 off the kit or bottle. FOUNDER200: ₹200 off the Sneaker Cleaning Kit or when buying 2 or more Foam Bottles. Only one coupon per order.</div></div></div>
{cartItems.map(item=><div key={item.sku} style={{display:"grid",gridTemplateColumns:"76px minmax(0,1fr)",gap:12,alignItems:"center",padding:"16px 0",borderBottom:"1px solid #333"}}><img src={productImage(item.sku)} alt={productName(item.sku)} style={{width:76,height:82,objectFit:"contain",background:"#101010"}}/><div><b style={{fontSize:14}}>{productName(item.sku)}</b><div style={{fontSize:12,color:"#aaa",marginTop:6}}>Quantity: {item.quantity}</div><div style={{fontSize:13,marginTop:6}}>₹{(item.sku==="KRELVEN-KIT"?599:399)*item.quantity}</div></div></div>)}
           <div style={{display:"flex",justifyContent:"space-between",padding:"18px 0",borderBottom:"1px solid #eee"}}><span>Estimated subtotal</span><b>₹{cartEstimate}</b></div>
           <div style={{display:"flex",justifyContent:"space-between",padding:"18px 0",borderBottom:"1px solid #eee"}}><span>Delivery (once per order)</span><b>₹99</b></div>
           {couponApplied&&<div style={{display:"flex",justifyContent:"space-between",padding:"14px 0",color:"#9ed6a6"}}><span>{couponCode} discount</span><b>−₹{couponCode==="FOUNDER200"?200:100}</b></div>}
        </aside>
      </div>}
      <footer style={{borderTop:"1px solid #e5e5e5",marginTop:72,paddingTop:22,fontSize:11,color:"#888"}}>© KRELVEN · Care for Your Sneakers · <a href="https://instagram.com/krelven.official" style={{color:"#c7c7c7"}}>@krelven.official</a></footer>
    </div>
    <style>{`@media(max-width:900px){.kv-checkout-layout{grid-template-columns:minmax(0,1fr)!important;gap:22px!important}.kv-checkout-aside{position:static!important;order:-1!important}} @media(max-width:760px){main.kv-checkout-page{padding:26px 18px!important}.kv-checkout-layout{grid-template-columns:minmax(0,1fr)!important;gap:18px!important}.kv-checkout-pair{grid-template-columns:minmax(0,1fr)!important}.kv-checkout-aside{position:static!important;padding:20px!important}.kv-checkout-page h1{font-size:clamp(38px,10vw,54px)!important}.kv-checkout-page h2{font-size:22px!important}.kv-checkout-page input,.kv-checkout-page button{max-width:100%;box-sizing:border-box}.kv-checkout-page img{max-width:100%;height:auto}.kv-checkout-page footer{margin-top:38px!important;line-height:1.8}} 
@media(max-width:760px){
 main.kv-checkout-page{padding:22px 16px!important}
 .kv-checkout-page h1{font-size:clamp(34px,9vw,48px)!important;line-height:1.05!important}
 .kv-checkout-page p{font-size:14px!important;line-height:1.7!important}
 .kv-checkout-page label{font-size:13px!important;line-height:1.5}
 .kv-checkout-page input,.kv-checkout-page select{font-size:16px!important;min-height:48px}
 .kv-checkout-page button{font-size:13px!important;min-height:50px}
 .kv-checkout-page aside{padding:18px!important}
 .kv-checkout-page footer{font-size:12px!important}
}
@media(max-width:760px){
main.kv-checkout-page{padding:22px 16px!important}
 .kv-checkout-page h1{font-size:clamp(34px,9vw,48px)!important;line-height:1.05!important}
 .kv-checkout-page p{font-size:14px!important;line-height:1.7!important}
 .kv-checkout-page label{font-size:13px!important;line-height:1.5}
 .kv-checkout-page input,.kv-checkout-page select{font-size:16px!important;min-height:48px}
 .kv-checkout-page button{font-size:13px!important;min-height:50px}
 .kv-checkout-page aside{padding:18px!important}
 .kv-checkout-page footer{font-size:12px!important}
}
@media(max-width:760px){
main.kv-checkout-page{padding:22px 16px!important}
.kv-checkout-page h1{font-size:clamp(34px,9vw,48px)!important;line-height:1.05!important}
.kv-checkout-page p{font-size:14px!important;line-height:1.7!important}
.kv-checkout-page label{font-size:13px!important;line-height:1.5}
.kv-checkout-page input,.kv-checkout-page select{font-size:16px!important;min-height:48px}
.kv-checkout-page button{font-size:13px!important;min-height:50px}
.kv-checkout-page aside{padding:18px!important}
.kv-checkout-page footer{font-size:12px!important}
}@media(max-width:420px){main.kv-checkout-page{padding:22px 14px!important}.kv-checkout-page form{gap:14px!important}.kv-checkout-page label{min-width:0}.kv-checkout-page button{width:100%}}`}</style>
  </main>
}
