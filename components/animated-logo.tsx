import Image from "next/image"
import { cn } from "@/lib/utils"

const LOGO_SRC = "/images/logo.png"

export function AnimatedLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative block shrink-0 overflow-hidden rounded-full", className)}
      aria-hidden="true"
    >
      <Image src={LOGO_SRC} alt="" fill sizes="44px" className="logo-sun-orbit" />
      <Image src={LOGO_SRC} alt="" fill sizes="44px" className="logo-word-disk" priority />
    </span>
  )
}
