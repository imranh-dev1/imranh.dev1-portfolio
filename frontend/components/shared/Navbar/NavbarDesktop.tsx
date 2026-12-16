"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { NAV_ITEMS } from "./navbar.config"

interface NavbarDesktopProps {
  activeSection: string
  onNavigate: (section: string) => void
}

const NavbarDesktop = ({ activeSection, onNavigate }: NavbarDesktopProps) => {
  const pathname = usePathname()

  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList className="gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isHash = item.href.includes("#")
          const section = item.href.replace("/#", "").replace("#", "")
          const isActive = isHash
            ? pathname === "/" && activeSection === section
            : pathname === item.href || pathname.startsWith(item.href + "/")

          return (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink asChild>
                <Link
                  href={item.href}
                  onClick={() => { if (isHash) onNavigate(section) }}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition duration-300 ${
                    isActive
                      ? "!hover:bg-secondary !bg-background text-primary"
                      : "!hover:bg-secondary text-white hover:text-primary"
                  }`}
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          )
        })}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export default NavbarDesktop
