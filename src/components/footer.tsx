"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Instagram,
  Youtube,
  ArrowRight
} from "lucide-react"
import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = {
    solutions: {
      title: "Çözümler",
      links: [
        { name: "MDZN Connect", href: "/how-it-works" },
        { name: "MDZN Suite", href: "#solutions" },
        { name: "MDZN Fanuka", href: "#solutions" },
        { name: "Referanslar", href: "#references" },
        { name: "API Entegrasyonları", href: "/contact" }
      ]
    },
    company: {
      title: "Şirket",
      links: [
        { name: "Mediazone Hakkında", href: "https://mediazonehq.com/" },
        // { name: "Kariyer", href: "#careers" },
        // { name: "Basın", href: "#press" },
        // { name: "Blog", href: "#blog" },
        { name: "İletişim", href: "/contact" }
      ]
    }
  }

  const socialLinks = [
    { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/mdznpartners/" },
    { name: "Twitter", icon: Twitter, href: "#twitter" },
    { name: "Instagram", icon: Instagram, href: "#instagram" },
    { name: "YouTube", icon: Youtube, href: "#youtube" }
  ]

  return (
    <footer className=" text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <Image src="/logos/logo.svg" alt="MDZN Partners" width={160} height={40} className="filter invert" />
            </Link>
            <p className="text-gray-300 mb-8 leading-relaxed">
              MDZN Partners, is ortaklığı pazarlama programlarını, 
              medya networklerini ve performans odaklı reklam 
              çözümlerini destekleyen teknolojiler geliştirir.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-gray-400 hover:text-white transition-colors p-2 rounded-full"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {Object.entries(footerSections).map(([key, section]) => (
              <div key={key}>
                <h4 className="font-semibold text-white mb-4">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href}
                        className="text-gray-300 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4">
            <div className="space-y-6">
              {/* HQ Address */}
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold mb-1">HQ</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Merkez Mah. Abidei Hürriyet Cad.<br />
                    Divan Saray No: 136-4<br />
                    Şişli/İSTANBUL
                  </p>
                </div>
              </div>

              {/* R&D Address */}
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold mb-1">R&D</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    İkitelli OSB Mah. YTÜ İkitelli Teknopark Sk.<br />
                    No:2 Teknik Üniversitesi<br />
                    Teknopark No:1 İç Kapı No: 1B25<br />
                    Başakşehir/İstanbul
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <span className="text-gray-300 text-sm">brand@mdznpartners.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Partner Logos */}
        {/* <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <Image src="/logos/hero-logo.svg" alt="YTÜ YILDIZ" width={80} height={32} className="filter invert" />
            <Image src="/logos/hero-logo.svg" alt="İKAS" width={80} height={32} className="filter invert" />
            <Image src="/logos/hero-logo.svg" alt="MEDIAZONE" width={120} height={32} className="filter invert" />
          </div>
        </div> */}
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} MDZN Partners. Tüm hakları saklıdır.
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-sm">
              <Link href="#privacy" className="text-gray-400 hover:text-white transition-colors">
                Sözleşmeler
              </Link>
              <Link href="#terms" className="text-gray-400 hover:text-white transition-colors">
                Gizlilik
              </Link>
              <Link href="#cookies" className="text-gray-400 hover:text-white transition-colors">
                Çerezler
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 