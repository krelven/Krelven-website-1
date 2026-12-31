import * as React from "react"

const SUPABASE_URL = "https://eqyupmylqwyinuvqtpoh.supabase.co"
const KEY = "sb_publishable_4VxjWI9pcgQH3_NgZNrbbg_LbSiDJvq"
const ADMIN_API = SUPABASE_URL + "/functions/v1/krelven-admin"
const ANALYTICS_API = SUPABASE_URL + "/functions/v1/krelven-analytics"
const TURNSTILE_SITE_KEY = "0x4AAAAAAGz2zdUk_xEdXQbL"
const storageKey = "krelven_admin_session"

export default function KrelvenAdmin({ style }) {
  const [email,setEmail] = React.useState("")
  const [password,setPassword] = React.useState("")
  const [accessKey,setAccessKey] = React.useState("")
  const [token,setToken] = React.useState("")
  const [refreshToken,setRefreshToken] = React.useState("")
  const [orders,setOrders] = React.useState([])
  const [inventory,setInventory] = React.useState([])
  const [analytics,setAnalytics] = React.useState(null)
  const [analyticsError,setAnalyticsError] = React.useState("")
  const [busy,setBusy] = React.useState(false)
  const [error,setError] = React.useState("")
  const [ready,setReady] = React.useState(false)
  const [captchaToken,setCaptchaToken] = React.useState("")
  const [captchaError,setCaptchaError] = React.useState("")
  const captchaContainer = React.useRef(null)
  const captchaWidgetId = React.useRef(null)
  const [filter,setFilter] = React.useState("all")
  const [editingSku,setEditingSku] = React.useState("")
  const [editQuantity,setEditQuantity] = React.useState("")
  const [editActive,setEditActive] = React.useState(true)
  const [editingOrderId,setEditingOrderId] = React.useState("")
  const [editPayment,setEditPayment] = React.useState("pending")
  const [editStatus,setEditStatus] = React.useState("awaiting_payment")
  const [editPaymentReference,setEditPaymentReference] = React.useState("")
  const [editTracking,setEditTracking] = React.useState("")
  const [editCourier,setEditCourier] = React.useState("")
  const [editNote,setEditNote] = React.useState("")
  const [copiedOrderId,setCopiedOrderId] = React.useState("")
  const [newOrderAlert,setNewOrderAlert] = React.useState(null)
  const [notificationPermission,setNotificationPermission] = React.useState(typeof Notification !== "undefined" ? Notification.permission : "unsupported")
  const seenOrderIds = React.useRef(new Set())

  const load = async (access, suppliedKey) => {
    const response = await fetch(ADMIN_API,{headers:{"apikey":KEY,"Authorization":"Bearer "+access,"x-krelven-access-key":suppliedKey || accessKey}})
    const data = await response.json()
    if (!response.ok) throw new Error(data?.error || "Admin access denied")
    const incomingOrders = data.orders || []
    const knownIds = seenOrderIds.current
    const freshOrder = knownIds.size ? incomingOrders.find(order => !knownIds.has(order.id)) : null
    if (freshOrder) {
      setNewOrderAlert(freshOrder)
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        try { new Notification("New KRELVEN order", { body: (freshOrder.order_number || "New order") + " · ₹" + (Number(freshOrder.total_paise || 0) / 100).toFixed(0), tag: "krelven-order-" + freshOrder.id }) } catch {}
      }
    }
    seenOrderIds.current = new Set(incomingOrders.map(order => order.id))
    setOrders(incomingOrders)
    setInventory(data.inventory || [])
    try {
      const analyticsResponse = await fetch(ANALYTICS_API + "?action=stats", {
        headers: { "apikey": KEY, "Authorization": "Bearer " + access, "x-krelven-access-key": suppliedKey || accessKey }
      })
      const analyticsData = await analyticsResponse.json()
      if (!analyticsResponse.ok) throw new Error(analyticsData?.error || "Unable to load website analytics")
      setAnalytics(analyticsData.analytics || null)
      setAnalyticsError("")
    } catch (analyticsLoadError) {
      setAnalyticsError(analyticsLoadError?.message || "Website analytics unavailable")
    }
  }

  const saveSession = session => {
    const expiresAt = Date.now() + Number(session.expires_in || 3600)*1000
    const value = {access_token:session.access_token,refresh_token:session.refresh_token,expires_at:expiresAt}
    try { window.sessionStorage.setItem(storageKey,JSON.stringify(value)) } catch {}
    setToken(value.access_token); setRefreshToken(value.refresh_token)
    return value
  }

  React.useEffect(()=>{ try { window.sessionStorage.removeItem(storageKey) } catch {} setReady(true) },[])

  React.useEffect(() => {
    let cancelled = false
    let retryTimer: number | undefined
    const w = window as any
    const renderCaptcha = () => {
      if (cancelled || !captchaContainer.current || !w.turnstile) return false
      if (captchaWidgetId.current !== null) return true
      try {
        captchaWidgetId.current = w.turnstile.render(captchaContainer.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "light",
          callback: (value) => { setCaptchaError(""); setCaptchaToken(value) },
          "expired-callback": () => setCaptchaToken(""),
          "error-callback": (code) => {
            setCaptchaToken("")
            setCaptchaError(String(code || "unknown"))
          },
        })
        return true
      } catch (error) {
        setCaptchaError(error?.message || "widget-render-failed")
        return false
      }
    }
    if (!renderCaptcha()) {
      let script = document.querySelector('script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]') as HTMLScriptElement | null
      if (!script) {
        script = document.createElement("script")
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        script.async = true
        script.defer = true
        script.addEventListener("load", () => renderCaptcha(), { once: true })
        script.addEventListener("error", () => setCaptchaError("turnstile-api-load-failed"), { once: true })
        document.head.appendChild(script)
      } else {
        script.addEventListener("load", () => renderCaptcha(), { once: true })
        script.addEventListener("error", () => setCaptchaError("turnstile-api-load-failed"), { once: true })
      }
      let attempts = 0
      retryTimer = window.setInterval(() => {
        attempts += 1
        if (renderCaptcha() || attempts >= 100) {
          if (retryTimer !== undefined) window.clearInterval(retryTimer)
          retryTimer = undefined
          if (attempts >= 100 && !w.turnstile) setCaptchaError("turnstile-api-not-ready")
        }
      }, 100)
    }
    return () => {
      cancelled = true
      if (retryTimer !== undefined) window.clearInterval(retryTimer)
      if (captchaWidgetId.current !== null && w.turnstile) {
        w.turnstile.remove(captchaWidgetId.current)
        captchaWidgetId.current = null
      }
    }
  }, [])

  const signIn = async e => {
    e.preventDefault(); setBusy(true); setError("")
    if (!captchaToken) { setError("Please complete the CAPTCHA verification."); setBusy(false); return }
    try {
      const response = await fetch(SUPABASE_URL+"/auth/v1/token?grant_type=password",{
        method:"POST",headers:{"Content-Type":"application/json","apikey":KEY},
        body:JSON.stringify({email,password,gotrue_meta_security:{captcha_token:captchaToken}})
      })
      const data = await response.json()
      if (!response.ok) throw new Error("Sign-in failed. Check your email and password.")
      const session = saveSession(data)
      await load(session.access_token,accessKey)
      setPassword("")
    } catch(e) {
      try { window.sessionStorage.removeItem(storageKey) } catch {}
      setToken(""); setAccessKey(""); setError(e?.message || "Unable to sign in.")
    } finally {
      setBusy(false)
      setCaptchaToken("")
      const w = window as any
      if (captchaWidgetId.current !== null && w.turnstile) w.turnstile.reset(captchaWidgetId.current)
    }
  }

  const logout = async () => {
    try { if(token) await fetch(SUPABASE_URL+"/auth/v1/logout",{method:"POST",headers:{"apikey":KEY,"Authorization":"Bearer "+token}}) } catch {}
    try { window.sessionStorage.removeItem(storageKey) } catch {}
    setToken(""); setRefreshToken(""); setAccessKey(""); setPassword(""); setOrders([]); setInventory([]); setAnalytics(null); setAnalyticsError(""); setError("")
  }

  const enableNotifications = async () => {
    if (typeof Notification === "undefined") { setNotificationPermission("unsupported"); return }
    try { const permission = await Notification.requestPermission(); setNotificationPermission(permission) } catch { setNotificationPermission("denied") }
  }

  React.useEffect(() => {
    if (!token) return
    const timer = window.setInterval(() => { load(token, accessKey).catch(() => {}) }, 15000)
    return () => window.clearInterval(timer)
  }, [token, accessKey])

  const startOrderEdit = order => {
    setEditingOrderId(order.id)
    setEditPayment(order.payment_status || "pending")
    setEditStatus(order.order_status || "awaiting_payment")
    setEditPaymentReference(order.payment_reference || "")
    setEditTracking(order.tracking_number || "")
    setEditCourier(order.courier || "")
    setEditNote("")
    setError("")
  }

  const saveOrderUpdate = async order => {
    setBusy(true); setError("")
    try {
      const response = await fetch(ADMIN_API,{method:"PATCH",headers:{"apikey":KEY,"Authorization":"Bearer "+token,"x-krelven-access-key":accessKey,"Content-Type":"application/json"},body:JSON.stringify({action:"update_order",order_id:order.id,payment_status:editPayment,order_status:editStatus,payment_reference:editPaymentReference,tracking_number:editTracking,courier:editCourier,note:editNote})})
      const data = await response.json()
      if(!response.ok) throw new Error(data?.error || "Could not update order")
      await load(token,accessKey)
      setEditingOrderId("")
    } catch(e) { setError(e?.message || "Update failed") }
    finally { setBusy(false) }
  }


  const copyAddress = async order => {
    const addressText = [
      order.address || "",
      [order.city, order.state].filter(Boolean).join(", "),
      order.pincode || "",
      "India",
    ].filter(Boolean).join("\n")
    try {
      await navigator.clipboard.writeText(addressText)
      setCopiedOrderId(order.id)
      window.setTimeout(() => setCopiedOrderId(current => current === order.id ? "" : current), 2200)
    } catch {
      setError("Could not copy address. Please allow clipboard access and try again.")
    }
  }

  const startInventoryEdit = item => {
    setEditingSku(item.sku)
    setEditQuantity(String(item.quantity))
    setEditActive(Boolean(item.active))
    setError("")
  }

  const updateInventory = async item => {
    const quantity = Number(editQuantity)
    if(!Number.isInteger(quantity) || quantity<0 || quantity>100000) { setError("Enter a whole stock quantity between 0 and 100000."); return }
    setBusy(true); setError("")
    try {
      const response = await fetch(ADMIN_API,{method:"PATCH",headers:{"apikey":KEY,"Authorization":"Bearer "+token,"x-krelven-access-key":accessKey,"Content-Type":"application/json"},body:JSON.stringify({action:"update_inventory",sku:item.sku,quantity,active:editActive})})
      const data=await response.json()
      if(!response.ok) throw new Error(data?.error || "Could not update inventory")
      await load(token,accessKey)
      setEditingSku("")
    } catch(e) { setError(e?.message || "Inventory update failed") } finally { setBusy(false) }
  }

  const exportCsv = () => {
    const cols = ["order_number","customer_name","mobile","email","address","city","state","pincode","quantity","total_paise","payment_status","order_status","tracking_number","courier","created_at"]
    const quote = value => '"'+String(value ?? "").replace(/"/g,'""')+'"'
    const csv = [cols.join(","),...orders.map(o=>cols.map(c=>quote(o[c])).join(","))].join("\n")
    const url = URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}))
    const a = document.createElement("a"); a.href=url; a.download="krelven-orders.csv"; a.click(); URL.revokeObjectURL(url)
  }

  const filtered = orders.filter(o => { if(filter==="all") return true; if(filter==="paid") return o.payment_status==="verified"; if(filter==="pending") return o.payment_status!=="verified"; if(filter==="shipping") return ["confirmed","processing","shipped"].includes(o.order_status); return o.order_status===filter })
  const panel = {background:"#fff",border:"1px solid #e8e8e8",padding:22}
  const button = {background:"#111",color:"#fff",border:0,padding:"12px 16px",fontWeight:700,fontSize:11,letterSpacing:".1em",cursor:"pointer"}
  return <main className="kv-admin-page" style={{...style,width:"100%",minHeight:"100vh",background:"#f5f5f3",color:"#111",fontFamily:"Arial,sans-serif",padding:"clamp(22px,5vw,64px)",boxSizing:"border-box"}}><style>{`.kv-admin-page{overflow-x:hidden}.kv-admin-page input,.kv-admin-page select,.kv-admin-page textarea{max-width:100%;box-sizing:border-box}.kv-admin-page button{min-height:42px;touch-action:manipulation}.kv-admin-page section,.kv-admin-page article{min-width:0;overflow-wrap:anywhere}.kv-admin-page a:focus-visible,.kv-admin-page button:focus-visible,.kv-admin-page input:focus-visible,.kv-admin-page select:focus-visible{outline:2px solid #111;outline-offset:3px}@keyframes kvAdminEnter{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.kv-admin-page>div{animation:kvAdminEnter .4s ease both}@media(max-width:520px){.kv-admin-page{padding:18px!important}.kv-admin-page h1{font-size:clamp(32px,9vw,42px)!important}.kv-admin-page section{padding:18px!important}.kv-admin-page button{max-width:100%;white-space:normal}}@media(prefers-reduced-motion:reduce){.kv-admin-page>div{animation:none!important}}`}</style>
    <div style={{maxWidth:1200,margin:"0 auto"}}>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap"}}>
        <a href="/" style={{fontSize:19,fontWeight:900,letterSpacing:".18em",color:"#111",textDecoration:"none"}}>KRELVEN <span style={{fontSize:10,color:"#999",letterSpacing:".12em"}}>ADMIN</span></a>
        {token && <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}><button onClick={enableNotifications} style={{...button,background:notificationPermission==="granted"?"#176b3a":"#fff",color:notificationPermission==="granted"?"#fff":"#111",border:"1px solid #ddd"}}>{notificationPermission==="granted"?"PHONE ALERTS ON":notificationPermission==="denied"?"ALERTS BLOCKED":"ENABLE PHONE ALERTS"}</button><button onClick={logout} style={button}>LOG OUT</button></div>}
      </header>
      {!ready ? <p style={{marginTop:80}}>Checking secure session…</p> : !token ? <section style={{...panel,maxWidth:460,margin:"80px auto"}}>
        <div style={{fontSize:11,letterSpacing:".18em",fontWeight:700,color:"#777"}}>PRIVATE ADMIN AREA</div>
        <h1 style={{fontSize:42,letterSpacing:"-.05em",margin:"14px 0"}}>Sign in.</h1>
        <p style={{fontSize:13,color:"#777",lineHeight:1.6}}>Access is restricted to authorised KRELVEN administrators. There is no public sign-up.</p>
        <form onSubmit={signIn} style={{display:"grid",gap:16,marginTop:24}}>
          <label style={{fontSize:12,fontWeight:700}}>EMAIL<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} style={{display:"block",boxSizing:"border-box",width:"100%",padding:14,marginTop:8,border:"1px solid #ddd"}}/></label>
          <label style={{fontSize:12,fontWeight:700}}>PASSWORD<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} style={{display:"block",boxSizing:"border-box",width:"100%",padding:14,marginTop:8,border:"1px solid #ddd"}}/></label>
          <label style={{fontSize:12,fontWeight:700}}>SECRET ACCESS KEYWORD<input type="password" required autoComplete="off" value={accessKey} onChange={e=>setAccessKey(e.target.value)} style={{display:"block",boxSizing:"border-box",width:"100%",padding:14,marginTop:8,border:"1px solid #ddd"}}/><small style={{display:"block",marginTop:6,color:"#888",fontWeight:400}}>Additional private verification required for every admin request.</small></label>
          <div ref={captchaContainer} style={{minHeight:65,display:"flex",justifyContent:"flex-start",alignItems:"center"}} aria-label="Cloudflare CAPTCHA verification"/>
          {captchaError && <p role="alert" style={{color:"#a21b13",fontSize:12}}>CAPTCHA diagnostic: {captchaError}</p>}
          {error && <p role="alert" style={{color:"#a21b13",fontSize:13}}>{error}</p>}
          <button type="submit" disabled={busy} style={{...button,padding:16}}>{busy?"SIGNING IN…":"SECURE SIGN IN →"}</button>
        </form>
      </section> : <div style={{marginTop:52}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:20,flexWrap:"wrap"}}>
          <div><div style={{fontSize:11,letterSpacing:".18em",fontWeight:700,color:"#777"}}>OPERATIONS</div><h1 style={{fontSize:"clamp(38px,6vw,60px)",letterSpacing:"-.06em",margin:"12px 0"}}>Orders & inventory</h1></div>
          <button onClick={exportCsv} style={button}>EXPORT CSV ↓</button>
        </div>
        {newOrderAlert && <div role="alert" style={{background:"#e9f7ed",border:"1px solid #b9dfc2",padding:16,margin:"18px 0",display:"flex",justifyContent:"space-between",gap:12,alignItems:"center",flexWrap:"wrap"}}><div><b>NEW ORDER RECEIVED</b><div style={{fontSize:13,marginTop:5}}>{newOrderAlert.order_number} · ₹{(Number(newOrderAlert.total_paise || 0)/100).toFixed(2)}</div></div><button onClick={()=>setNewOrderAlert(null)} style={{...button,background:"#fff",color:"#111",border:"1px solid #cbd9ce"}}>DISMISS</button></div>}
        {error && <p role="alert" style={{background:"#fff0ef",padding:14,color:"#a21b13"}}>{error}</p>}
        <p style={{fontSize:11,color:"#777",marginTop:8}}>Live order check: every 15 seconds while this dashboard is open.</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14,margin:"26px 0"}}>
          <div style={panel}><div style={{fontSize:11,color:"#888"}}>TOTAL ORDERS LOADED</div><strong style={{fontSize:30}}>{orders.length}</strong></div>
          <div style={panel}><div style={{fontSize:11,color:"#888"}}>KIT STOCK</div><strong style={{fontSize:30}}>{inventory.find(i=>i.sku==="KRELVEN-KIT")?.quantity ?? "—"}</strong></div>
          <div style={panel}><div style={{fontSize:11,color:"#888"}}>AWAITING PAYMENT</div><strong style={{fontSize:30}}>{orders.filter(o=>o.payment_status!=="verified").length}</strong></div>
        </div>
        <h2 style={{fontSize:22,margin:"36px 0 14px"}}>Website Analytics</h2>
        <p style={{fontSize:12,color:"#777",lineHeight:1.7,margin:"-4px 0 14px"}}>Unique visitors are counted by a random browser ID. The same browser is counted once per reporting period; another device or a cleared browser storage may count separately. Tracking starts after this update is published. Admin visits are excluded.</p>
        {analyticsError && <p role="status" style={{fontSize:12,color:"#a21b13",background:"#fff0ef",padding:12}}>{analyticsError}</p>}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:12,marginBottom:18}}>
          {[
            ["UNIQUE VISITORS · ALL TIME",analytics?.total_visitors],
            ["TODAY'S VISITORS",analytics?.today_visitors],
            ["YESTERDAY'S VISITORS",analytics?.yesterday_visitors],
            ["LAST 7 DAYS",analytics?.last_7_days_visitors],
            ["LAST 30 DAYS",analytics?.last_30_days_visitors],
            ["TOTAL PAGE VIEWS",analytics?.total_page_views],
            ["LIVE · LAST 5 MIN",analytics?.live_visitors],
          ].map(([label,value])=><div key={label} style={panel}><div style={{fontSize:10,color:"#888",letterSpacing:".06em"}}>{label}</div><strong style={{fontSize:30,display:"block",marginTop:9}}>{value === undefined || value === null ? "—" : Number(value).toLocaleString("en-IN")}</strong></div>)}
        </div>
        <section style={{...panel,marginBottom:30}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
            <b>Visitor trend · Last 7 days</b>
            <span style={{fontSize:11,color:"#888"}}>Unique browsers per day · India time</span>
          </div>
          {analytics?.daily_series?.length ? (() => {
            const maxVisitors = Math.max(1, ...analytics.daily_series.map(day => Number(day.visitors || 0)))
            return <div style={{display:"grid",gridTemplateColumns:"repeat(7,minmax(0,1fr))",gap:8,alignItems:"end",height:174,marginTop:22}}>
              {analytics.daily_series.map(day => {
                const visitors = Number(day.visitors || 0)
                const height = visitors ? Math.max(10, Math.round(visitors / maxVisitors * 118)) : 4
                return <div key={day.date} style={{height:"100%",display:"flex",flexDirection:"column",justifyContent:"end",alignItems:"center",gap:7,minWidth:0}}>
                  <span style={{fontSize:10,color:"#555"}}>{visitors}</span>
                  <div title={day.date + ": " + visitors + " unique visitors"} style={{height,width:"100%",maxWidth:42,background:"#d71920",borderRadius:"4px 4px 0 0"}}/>
                  <span style={{fontSize:9,color:"#888"}}>{new Date(day.date + "T12:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</span>
                </div>
              })}
            </div>
          })() : <p style={{fontSize:12,color:"#888",marginTop:20}}>No visitor data recorded yet.</p>}
        </section>
        <h2 style={{fontSize:22,margin:"36px 0 14px"}}>Inventory</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12,marginBottom:30}}>
          {inventory.map(item=><article key={item.sku} style={panel}>
            <b>{item.product_name}</b>
            <p style={{fontSize:12,color:"#777"}}>{item.sku} · {item.active?"Active":"Inactive"}</p>
            {editingSku===item.sku ? <div style={{display:"grid",gap:12,marginTop:14}}>
              <label style={{fontSize:12,fontWeight:700}}>STOCK QUANTITY
                <input type="number" min="0" max="100000" step="1" inputMode="numeric" value={editQuantity} onChange={e=>setEditQuantity(e.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:13,marginTop:7,border:"1px solid #ccc",fontSize:18}}/>
              </label>
              <label style={{display:"flex",alignItems:"center",gap:9,fontSize:13}}>
                <input type="checkbox" checked={editActive} onChange={e=>setEditActive(e.target.checked)}/> Product active / available for sale
              </label>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                <button onClick={()=>updateInventory(item)} disabled={busy} style={button}>{busy?"SAVING…":"SAVE STOCK"}</button>
                <button onClick={()=>setEditingSku("")} disabled={busy} style={{...button,background:"#eee",color:"#111"}}>CANCEL</button>
              </div>
            </div> : <>
              <strong style={{fontSize:26}}>{item.quantity}</strong>
              <div style={{fontSize:11,color:"#888"}}>units in stock</div>
              <button onClick={()=>startInventoryEdit(item)} disabled={busy} style={{...button,marginTop:14}}>EDIT STOCK</button>
            </>}
          </article>)}
        </div>
        <h2 style={{fontSize:22,margin:"36px 0 14px"}}>Orders</h2>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",margin:"14px 0"}}>
          {[
            ["all","ALL ORDERS"],["shipping","SHIPPING"],["shipped","SHIPPED"],["cancelled","CANCELLED"],["paid","PAID ORDERS"],["pending","PENDING PAYMENT"]
          ].map(([value,label])=><button key={value} onClick={()=>setFilter(value)} style={{...button,background:filter===value?"#111":"#fff",color:filter===value?"#fff":"#111",border:"1px solid #ddd"}}>{label}</button>)}
        </div>
        <div style={{fontSize:12,color:"#777",marginBottom:12}}>{filtered.length} order(s) shown</div>
        <div style={{display:"grid",gap:12}}>
          {filtered.map(order=><article key={order.id} style={panel}>
            <div style={{display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}>
              <div><b style={{fontSize:17}}>{order.order_number}</b><div style={{fontSize:12,color:"#888",marginTop:5}}>{new Date(order.created_at).toLocaleString()}</div></div>
              <div style={{fontSize:12,textAlign:"right"}}><b>{order.payment_status.toUpperCase()}</b><div style={{color:"#777",marginTop:5}}>{order.order_status.toUpperCase()}</div></div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginTop:20,fontSize:13}}>
              <div><b>{order.customer_name}</b><div>{order.mobile}</div><div>{order.email || "No email"}</div><div>UPI ref: {order.payment_reference || "Not entered"}</div></div>
              <div>{order.address}<br/>{order.city}, {order.state} {order.pincode}</div>
              <div>{order.quantity} × KRELVEN Kit<br/><b>₹{(order.total_paise/100).toFixed(2)}</b></div>
              <div>{order.courier || "Courier not set"}<br/>{order.tracking_number || "Tracking not set"}</div>
            </div>
            <button onClick={()=>copyAddress(order)} style={{...button,marginTop:18,background:copiedOrderId===order.id?"#176b3a":"#fff",color:copiedOrderId===order.id?"#fff":"#111",border:"1px solid #ccc"}}>
              {copiedOrderId===order.id ? "COPIED ✓" : "COPY ADDRESS ⧉"}
            </button>
            {editingOrderId===order.id ? <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:12,marginTop:20,padding:18,background:"#f7f7f5",border:"1px solid #e5e5e5"}}>
              <label style={{fontSize:11,fontWeight:700}}>PAYMENT STATUS<select value={editPayment} onChange={e=>setEditPayment(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:7,border:"1px solid #ccc",background:"#fff"}}>{["pending","under_review","verified","rejected","refunded"].map(v=><option key={v} value={v}>{v.toUpperCase()}</option>)}</select></label>
              <label style={{fontSize:11,fontWeight:700}}>ORDER STATUS<select value={editStatus} onChange={e=>setEditStatus(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:7,border:"1px solid #ccc",background:"#fff"}}>{["awaiting_payment","confirmed","processing","shipped","delivered","cancelled"].map(v=><option key={v} value={v}>{v.toUpperCase()}</option>)}</select></label>
              <label style={{fontSize:11,fontWeight:700}}>UPI REFERENCE<input value={editPaymentReference} onChange={e=>setEditPaymentReference(e.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:12,marginTop:7,border:"1px solid #ccc"}}/></label>
              <label style={{fontSize:11,fontWeight:700}}>TRACKING NUMBER<input value={editTracking} onChange={e=>setEditTracking(e.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:12,marginTop:7,border:"1px solid #ccc"}}/></label>
              <label style={{fontSize:11,fontWeight:700}}>COURIER<input value={editCourier} onChange={e=>setEditCourier(e.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:12,marginTop:7,border:"1px solid #ccc"}}/></label>
              <label style={{fontSize:11,fontWeight:700}}>INTERNAL NOTE<input value={editNote} onChange={e=>setEditNote(e.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:12,marginTop:7,border:"1px solid #ccc"}}/></label>
              <div style={{gridColumn:"1 / -1",display:"flex",gap:8,flexWrap:"wrap"}}><button onClick={()=>saveOrderUpdate(order)} disabled={busy} style={button}>{busy?"SAVING…":"SAVE ORDER UPDATE"}</button><button onClick={()=>setEditingOrderId("")} disabled={busy} style={{...button,background:"#eee",color:"#111"}}>CANCEL</button></div>
              <p style={{gridColumn:"1 / -1",fontSize:11,color:"#777",margin:0}}>Only mark payment VERIFIED after checking the actual payment receipt. Fulfilment is subject to server-side validation.</p>
            </div> : <button onClick={()=>startOrderEdit(order)} disabled={busy} style={{...button,marginTop:20}}>UPDATE ORDER</button>}
          </article>)}
          {filtered.length===0 && <div style={panel}>No orders in this filter yet.</div>}
        </div>
      </div>}
      <footer style={{marginTop:60,borderTop:"1px solid #ddd",paddingTop:18,fontSize:11,color:"#888"}}>Private KRELVEN operations · Customer data is visible only after administrator authentication.</footer>
    </div>
  </main>
}
