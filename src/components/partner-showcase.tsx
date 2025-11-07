"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { VelocityScroll } from "./magicui/scroll-based-velocity";
import { Badge } from "./ui/badge";
import { Sparkles } from "lucide-react";
import { Roboto_Condensed } from "next/font/google"
import { cn } from "@/lib/utils";
import statsData from "@/data/stats.json";

const roboto = Roboto_Condensed({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export function PartnerShowcase() {
  const partners = [
    "İKAS", "ONEDİO", "MYNET", "WEBTEKNO", "PAEN", 
    "PROTEIN OCEAN", "FROPIE", "WUNDER", "ZEKİ", 
    "MİNİSO", "PETZZSHOP", "THE CEEL", "VITA CEEL"
  ]

  // Map partner names to logo filenames
  const partnerLogos = [
    { name: "İKAS", file: "/refs/ikas.png" },
    { name: "ONEDİO", file: "/refs/onedio.png" },
    { name: "MYNET", file: "/refs/mynet.png" },
    { name: "WEBTEKNO", file: "/refs/webtekno.png" },
    { name: "PAEN", file: "/refs/paen.png" },
    { name: "PROTEIN OCEAN", file: "/refs/proteinocean.png" },
    { name: "FROPIE", file: "/refs/fropie.png" },
    { name: "WUNDER", file: "/refs/wunder.png" },
    { name: "ZEKİ", file: "/refs/zeki.png" },
    { name: "MİNİSO", file: "/refs/miniso.png" },
    { name: "PETZZSHOP", file: "/refs/petzzshop.png" },
    { name: "THE CEEL", file: "/refs/theceel.png" },
    { name: "VITA CEEL", file: "/refs/vitaceel.png" },
  ];

  return (
    <section className="py-8 bg-background border-b border-border">
      <div className="mx-auto  overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <h2 className="text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-[0.2em]">
            Güvenilen Partnerlerimiz
          </h2>
        </motion.div>

        {/* Partners Grid */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          {partnerLogos.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="bg-muted hover:bg-muted/80 transition-colors duration-300 rounded-lg p-6 w-full h-20 flex items-center justify-center group">
                <Image
                  src={partner.file}
                  alt={partner.name}
                  width={120}
                  height={40}
                  className="object-contain max-h-10 group-hover:scale-105 transition-transform duration-300 filter brightness-0 invert"
                />
              </div>
            </motion.div>
          ))}
        </div> */}

        {/* Animated Logos Carousel */}
        <div className="mt-10">
          <VelocityScroll className="flex flex-col space-x-8 space-y-6 mb-24 px-10 md:px-20" defaultVelocity={5} numRows={2}>
            {[...partnerLogos, ...partnerLogos].map((partner, index) => (  
              <div key={`${partner.name}-${index}`} className={"flex-shrink-0 rounded-lg px-6 py-3 flex items-center justify-center"}>
                <Image
                  src={partner.file}
                  alt={partner.name}
                  width={120}
                  height={40}
                  quality={50}
                  className="object-contain max-h-10 filter brightness-0 invert"
                />
              </div>
            ))}
          </VelocityScroll>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="my-20 md:my-28 overflow-x-clip"
        >
          <div className="flex flex-row gap-8 overflow-x-auto scrollbar-thin scrollbar-thumb-muted-foreground/30 scrollbar-track-transparent 2xl:justify-center py-2 -mx-4 px-8 md:px-32">
            {statsData.map((stat, index) => (
              <div key={index} className="space-y-12 min-w-54 max-w-54 min-h-64 h-64 flex flex-col justify-between flex-shrink-0 p-5 rounded-3xl border">
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
                <div>
                  <div className={cn("text-4xl md:text-5xl font-normal text-foreground mb-2 flex items-center", roboto.className)}>
                    <div className="relative">
                      {stat.value}
                    </div>
                  </div>
                  <div className="text-sm font-thin text-primary mb-2">{stat.title}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
} 