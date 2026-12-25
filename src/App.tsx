import KrelvenHome from "./KrelvenHome"
import KrelvenInfoPage from "./KrelvenInfoPage"
import KrelvenCheckout from "./KrelvenCheckout"
import KrelvenAdmin from "./KrelvenAdmin"

const pages: Record<string, { title: string; description: string }> = {
  "/shop": {
    title: "Shop the KRELVEN Kit",
    description: "The KRELVEN Sneaker Cleaning Kit includes a foam shoe cleaner bottle, wooden rectangular brush and dark grey microfiber cloth. Introductory price ₹599.",
  },
  "/product/krelven-sneaker-cleaning-kit": {
    title: "KRELVEN Sneaker Cleaning Kit",
    description: "₹599 introductory offer · Foam shoe cleaner, wooden rectangular brush and dark grey microfiber cloth. Add the kit to your cart to place an order.",
  },
  "/about": {
    title: "The Story Behind KRELVEN",
    description: "KRELVEN began with two school friends, Devadhi Dev Acharya and Ansh Modanwal, who met in Class 11 and started building a sneaker-care brand. We’re building carefully, one step at a time.",
  },
  "/contact": {
    title: "Contact KRELVEN",
    description: "For product and order support, contact KRELVEN at Krelven.official@gmail.com or +91 96951 20573, or message @krelven.official.",
  },
  "/cart": {
    title: "Your Cart",
    description: "Review the KRELVEN Sneaker Cleaning Kit and quantity in your cart before continuing to checkout.",
  },
  "/order-confirmation": {
    title: "Order Confirmation",
    description: "Your order request is received. It remains pending until KRELVEN manually verifies your UPI payment.",
  },
  "/track-order": {
    title: "Track Your Order",
    description: "Track your order using your order number and the mobile number entered at checkout.",
  },
  "/faq": {
    title: "Frequently Asked Questions",
    description: "Find answers about the KRELVEN Sneaker Cleaning Kit, usage guidance, introductory shipping offer and customer support.",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "Learn how KRELVEN collects, uses, shares and protects customer and order information.",
  },
  "/terms": {
    title: "Terms & Conditions",
    description: "Please review these terms before placing an order with KRELVEN.",
  },
  "/shipping-policy": {
    title: "Shipping Policy",
    description: "Free shipping for the first 50 eligible kit orders. A ₹90 shipping charge applies after the introductory offer ends.",
  },
  "/refund-policy": {
    title: "No-Return Policy",
    description: "KRELVEN does not accept returns or exchanges for change of mind or personal preference. Please read the policy below.",
  },
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/"
  if (path === "/") return <KrelvenHome style={{}} />
  if (path === "/checkout") return <KrelvenCheckout style={{}} />
  if (path === "/admin") return <KrelvenAdmin style={{}} />
  const page = pages[path]
  if (page) return <KrelvenInfoPage title={page.title} description={page.description} style={{}} />
  return <KrelvenHome style={{}} />
}
