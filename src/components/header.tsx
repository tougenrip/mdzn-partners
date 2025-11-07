"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu"


export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled || isMenuOpen ? "border-b border-border backdrop-blur supports-[backdrop-filter]:bg-background/60" : "border-none bg-transparent"
    )}>
      <div className="container py-2 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logos/logo.svg" alt="MDZN Partners" height={80} width={60} className="filter invert max-md:p-1" />
          </Link>

          {/* Desktop Navigation */}
          

          <NavigationMenu className="hidden md:flex items-center space-x-2">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/#solutions"
                    className={cn(
                      "px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                      isScrolled ? "text-foreground hover:bg-accent" : "text-muted-foreground hover:bg-accent"
                    )}
                  >
                    Çözümler
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/how-it-works"
                    className={cn(
                      "px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                      isScrolled ? "text-foreground hover:bg-accent" : "text-muted-foreground hover:bg-accent"
                    )}
                  >
                    Nasıl Çalışır?
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              {/* <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/blog"
                    className={cn(
                      "px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                      isScrolled ? "text-white hover:bg-accent" : "text-muted-foreground hover:bg-accent"
                    )}
                  >
                    Blog
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="#insights"
                    className={cn(
                      "px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                      isScrolled ? "text-white hover:bg-accent" : "text-muted-foreground hover:bg-accent"
                    )}
                  >
                    Insights
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem> */}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="#contact">Başvuru</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/request-demo">Demo Talebi</Link>
            </Button>
            <Button asChild>
              <Link href="https://dashboard.mdznconnect.com/">Giriş Yap</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border py-4"
            >
              <nav className="flex flex-col space-y-4"> 
                <Link 
                  href="/how-it-works" 
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Nasıl Çalışır?
                </Link>
                <Link 
                  href="/blog" 
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Blog
                </Link>
                <div className="flex flex-col space-y-2 pt-4">
                  <Button variant="outline" asChild>
                    <Link href="#contact">İletişime Geç</Link>
                  </Button>
                  <Button asChild>
                    <Link href="#demo">Demo Talebi</Link>
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
} 

