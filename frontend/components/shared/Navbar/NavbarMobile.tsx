"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { NAV_ITEMS } from "./navbar.config"

interface NavbarMobileProps {
  open: boolean
  activeSection: string
  onNavigate: (section: string) => void
  onClose: () => void
}

const NavbarMobile = ({ open, activeSection, onNavigate, onClose }: NavbarMobileProps) => {
  const pathname = usePathname()

  return (
    <Sheet open={open} onOpenChange={(value) => !value && onClose()}>
      <SheetContent side="right" className="w-72 border-primary/20 bg-background text-white sm:w-85">
        <SheetHeader>
          <SheetTitle className="text-left text-white">Navigation</SheetTitle>
        </SheetHeader>

        <nav className="mt-6 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isHash = item.href.includes("#")
            const section = item.href.replace("/#", "").replace("#", "")
            const isActive = isHash ? pathname === "/" && activeSection === section : pathname === item.href || pathname.startsWith(item.href + "/")

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => { if (isHash) onNavigate(section); onClose() }}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition duration-300 ${isActive ? "bg-primary/10 text-primary" : "text-white hover:bg-primary/5 hover:text-primary"}`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            )
          })}

          <div className="mt-4 border-t border-border pt-4 flex flex-col gap-2">
            <Link href="/login" onClick={onClose} className="rounded-xl px-4 py-3 font-semibold text-white hover:bg-primary/5 hover:text-primary">Dashboard / Login</Link>
            <Button asChild variant="secondary" className="uppercase tracking-wide">
              <Link href="https://drive.google.com/file/d/13GHWjvyMLDpHR1dQj-YDDPkhhujJM1LL/view?usp=sharing" target="_blank" rel="noopener noreferrer">Download CV</Link>
            </Button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}

export default NavbarMobile
