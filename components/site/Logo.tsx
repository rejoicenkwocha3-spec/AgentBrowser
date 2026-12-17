import Image from "next/image";
import Link from "next/link";
export function Logo({ size = 40, light = false }: { size?: number; light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="AgentBrowser home">
      <Image src="/logo.png" alt="" width={size * 1.77} height={size} priority style={{ height: size, width: "auto" }} />
      <span className={`text-[1.6rem] font-semibold tracking-tight leading-none ${light ? "text-white" : "text-ink"}`} style={{ fontFamily: "var(--font-geist-mono)" }}>
        Agent<span className="text-brand">Browser</span>
      </span>
    </Link>
  );
}
