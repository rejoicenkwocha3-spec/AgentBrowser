import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
export default function NotFound() {
  return (<><Header /><main className="dots"><div className="frame pad !border-transparent py-32"><div className="mono-label text-[#41507a]">404</div><h1 className="mt-4 text-6xl font-semibold"><span className="hl bg-cream">Page not found.</span></h1><Link href="/" className="btn btn-dark mt-10">Back home</Link></div></main><Footer /></>);
}
