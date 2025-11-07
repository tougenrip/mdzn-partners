"use client"
import { motion } from "framer-motion"
import { Button } from "./ui/button"
import { ArrowRight } from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"


export function CtaSection() {

  const pathname = usePathname()
  const getColor = () => {
    switch (pathname) {
      case "/how-it-works/yayinci":
        return "#a3a2ca"
      case "/how-it-works/marka":
        return "#ede837"
      case "/how-it-works/ajans":
        return "#f15922"
      default:
        return undefined
    }
  }

    return (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl p-8 md:p-12 text-center border bg-gradient-to-b from-muted/30 to-transparent"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-3">
            Hangi Rolde Olursanız Olun, MDZN Partners Yanınızda
          </h3>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Dijital iş birliklerinizi bir sonraki seviyeye taşımaya hazır mısınız?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" asChild className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link href="/request-demo">Demo Talep Et</Link>
            </Button>
            <Button
              size="lg"
              asChild
              className={getColor() ? "text-white" : undefined}
              style={{ backgroundColor: getColor() }}
            >
              <Link href="/how-it-works">
                Hemen Başla
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.div>
    )
}