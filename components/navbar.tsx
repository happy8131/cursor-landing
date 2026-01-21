import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"

export function Navbar() {
  return (
    <nav className="w-full px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between border-b border-border">
      {/* Logo */}
      <div className="flex-shrink-0">
        <Link href="/" className="text-xl font-bold text-foreground">
          럿지
        </Link>
      </div>

      {/* Navigation Links */}
      <NavigationMenu className="hidden md:flex flex-1 justify-center">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="/#services">서비스</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="/#brands">브랜드</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="/company">회사소개</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="/#contact">문의</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="/blog">블로그</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      {/* CTA Buttons */}
      <div className="flex-shrink-0 flex items-center gap-3">
        <ThemeToggle />
        <Button asChild variant="default" size="default">
          <a href="tel:010-3006-9310">비즈니스 문의</a>
        </Button>
      </div>
    </nav>
  )
}
