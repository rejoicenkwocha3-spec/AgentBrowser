import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/site/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo size={36} />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">{children}</div>
        <p className="text-sm text-mute"><Link href="/" className="hover:underline">← Back to site</Link></p>
      </div>
      <div className="dots relative hidden overflow-hidden lg:block">
        <h2 className="absolute left-12 right-12 top-24 text-5xl font-semibold leading-[1.15] tracking-tight text-white"><span className="hl bg-brand">Give your agents access to the whole web.</span></h2>
        <Image src="/art/hero-mountains.png" alt="" width={1800} height={520} className="pixelated absolute bottom-0 left-0 w-full" />
      </div>
    </div>);
}
