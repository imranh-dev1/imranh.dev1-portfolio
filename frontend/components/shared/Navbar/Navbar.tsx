"use client"

import { useEffect, useState } from "react"
import { DownloadIcon, Menu } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import NavbarLogo from "./NavbarLogo"
import NavbarDesktop from "./NavbarDesktop"
import NavbarMobile from "./NavbarMobile"

const Navbar = () => {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (pathname !== "/") return
    const sections = document.querySelectorAll<HTMLElement>("section[id]")
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) setActiveSection(visible[0].target.id)
      },
      { rootMargin: "-100px 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (pathname === "/projects") setActiveSection("projects")
    else if (pathname === "/") setActiveSection("home")
  }, [pathname])

  const handleNavigate = (section: string) => {
    setActiveSection(section)
    setMobileMenuOpen(false)
  }

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-0">
        <nav className="my-4 rounded-full border border-primary bg-background/95 px-4 shadow-lg backdrop-blur-md sm:px-6">
          <div className="flex h-14 items-center justify-between">
            <NavbarLogo onClick={() => { setActiveSection("home"); setMobileMenuOpen(false) }} />
            <NavbarDesktop activeSection={activeSection} onNavigate={handleNavigate} />
            <div className="hidden lg:flex items-center gap-2">
              <Button asChild variant="ghost" size="sm" className="text-white hover:text-primary">
                <Link href="/login">Dashboard</Link>
              </Button>
              <Button asChild variant="secondary" size="default" className="tracking-wide uppercase">
                <Link href="https://drive.google.com/file/d/13GHWjvyMLDpHR1dQj-YDDPkhhujJM1LL/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <DownloadIcon size={18} />
                  Download CV
                </Link>
              </Button>
            </div>
            <div className="lg:hidden">
              <Button type="button" variant="ghost" size="icon" aria-label="Open navigation" onClick={() => setMobileMenuOpen(true)} className="rounded-full text-white hover:bg-primary/10 hover:text-primary">
                <Menu size={22} />
              </Button>
            </div>
          </div>
        </nav>
      </div>
      <NavbarMobile open={mobileMenuOpen} activeSection={activeSection} onNavigate={handleNavigate} onClose={() => setMobileMenuOpen(false)} />
    </header>
  )
}

export default Navbar
