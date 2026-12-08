import Image from "next/image";
import Link from "next/link";

export function Logo({ href = "/", inverse = false }: { href?: string; inverse?: boolean }) {
  return (
    <Link href={href} className="flex items-center rounded-md" aria-label="Nesara Computer Education, home">
      <Image
        src="/brand/nesara-mark.png"
        alt="Nesara Computer Education"
        width={180}
        height={60}
        className={`h-16 w-auto object-contain ${inverse ? "brightness-0 invert" : ""}`}
        priority
      />
    </Link>
  );
}
