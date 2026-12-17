import type { Metadata } from "next";
import { ContactForm } from "@/components/site/ContactForm";
export const metadata: Metadata = { title: "Contact", description: "Talk to the AgentBrowser team." };
export default function Contact() {
  return (<section className="dots"><div className="frame pad !border-transparent grid gap-14 py-20 lg:grid-cols-2 lg:py-28">
    <div><div className="mono-label mb-6 text-[#41507a]">Contact</div><h1 className="text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.05] tracking-tight"><span className="hl bg-pinkl">Talk to our team.</span></h1>
      <p className="mt-8 max-w-md text-xl">Questions about plans, limits, security reviews or a custom deployment? Send a note and we’ll get back to you.</p></div>
    <div className="bg-white p-8 shadow-[8px_8px_0_var(--color-lav)]"><ContactForm /></div>
  </div></section>);
}
