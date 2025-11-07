"use client"

import { motion } from "framer-motion"
import mzsvg from "@/../public/mz.svg"
import MetallicPaint, { parseLogoImage } from "./rb/animations/MetallicPaint/MetallicPaint"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import Silk from "./rb/backgrounds/Silk/Silk"
import Image from "next/image"
import CardSwap, { Card } from "./rb/components/CardSwap/CardSwap"
import { CardContent, CardTitle, CardHeader } from "./ui/card"
import { Handshake } from "lucide-react"
import { Button } from "./ui/button"
import Link from "next/link"
import { WordRotate } from "./magicui/word-rotate"
import { AuroraText } from "./magicui/aurora-text"
import { MorphingText } from "./magicui/morphing-text"
import { Roboto_Condensed } from "next/font/google"
import { useRouter } from "next/navigation"

const roboto = Roboto_Condensed({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export function   HeroSection() {
  const router = useRouter()
  const targetAudiences = [
    "MARKA", "MECRA", "INFLUENCER", "AJANS", 
    "FINTECH", "UYGULAMA", "OYUN", "ETKİNLİK"
  ]

  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);


  useEffect(() => {

    async function loadDefaultImage() {

      try {

        const response = await fetch("/logos/logo.svg");

        const blob = await response.blob();

        const file = new File([blob], "default.png", { type: blob.type });


        const parsedData = await parseLogoImage(file);

        setImageData(parsedData?.imageData ?? null);
        setImageLoaded(true)

      } catch (err) {

        console.error("Error loading default image:", err);

      }

    }


    loadDefaultImage();

  }, []);



  return (
    <section className="relative bg-gradient-to-b from-background to-background overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_85%,transparent_98%,transparent_100%)]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-25"
      >
        {/* <Beams
          beamWidth={2}
          beamHeight={20}
          beamNumber={25}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={2}
          scale={0.4}
          rotation={45} 
        /> */}

        {/* <Silk
          speed={5}
          scale={1}
          color="#7B7481"
          noiseIntensity={.5}
          rotation={0}
        /> */}
      </motion.div>
      <div className="mx-auto px-0 md:pl-5 lg:px-8">
        <div className="w-full mx-auto overflow-hidden 2xl:max-w-[1800px] relative">
          {/* Target Audience Badges */}
          {/* <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {targetAudiences.map((audience, index) => (
              <motion.div
                key={audience}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Badge variant="secondary" className="text-xs font-medium">
                  {audience}
                </Badge>
              </motion.div>
            ))}
          </motion.div> */}
          <div className="h-screen lg:h-[80vh] min-h-[640px] max-h-[720px] w-full mx-auto flex flex-row lg:mx-5 justify-center ">
              {/* Main Headlines */}
              {/* <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-8"
              >
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight">
                  TÜM İŞBİRLİKLERİNİZ
                  <br />
                  <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                    TEK PLATFORMDA
                  </span>
                </h1>
                <div className="text-lg md:text-xl text-muted-foreground space-y-2">
                  <p>TÜM DİJİTAL İŞ BİRLİKLERİ</p>
                  <p>AKILLI İŞ BİRLİĞİ YÖNETİMİ</p>
                  <p className="font-semibold">TEK PLATFORM. TÜM İŞ BİRLİKLERİ.</p>
                </div>
              </motion.div> */}

              {/* Value Proposition */}
              {/* <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mb-12"
              >
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Tüm dijital iş birliklerinizi — affiliate, influencer ve medya — tek bir platformdan 
                  kolayca yönetin, takip edin ve büyütün. Yayıncılar, markalar ve içerik üreticileriyle 
                  kurduğunuz tüm iş birliklerini tek merkezden yönetin; performansı gerçek zamanlı takip edin, 
                  gelirinizi ölçekleyin.
                </p>
              </motion.div> */}

              {/* Primary CTAs */}
              {/* <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
              >
                <Button size="lg" className="text-lg px-8 py-6 h-auto" asChild>
                  <Link href="#how-it-works">
                    KEŞFEDİN
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto" asChild>
                  <Link href="#demo">
                    <Play className="mr-2 h-5 w-5" />
                    DENEYİN
                  </Link>
                </Button>
              </motion.div> */}
              {/*<motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 2 }}
                style={{
                  margin: "-40px"
                }}
                className={cn(
                  "h-64 w-64 flex items-center justify-center"
                )}
              >
               <MetallicPaint imageData={imageData ?? mzsvg} params={{
                patternScale: 2,
                refraction: 0.015,
                edge: 1,
                patternBlur: 0.005,
                liquid: 0.07,
                speed: 0.3}} 
                
                /> 
              </motion.div>*/}
              <div className="flex flex-row max-md:flex-col gap-10 md:gap-16 h-full w-screen pt-28 md:pt-24 md:items-center md:justify-between">
                <div className="flex flex-col xl:flex-row w-[100%] gap-4 max-md:w-full max-md:place-items-center">
                {/* <Image src="/logos/hero-logo.svg" alt="MDZN Partners" width={120} height={120} className="max-md:hidden" /> */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-5 max-md:p-5 md:w-[45%] lg:w-full"
              >
                <h1 className={cn("text-4xl md:text-6xl text-center md:text-left self-center mx-auto !w-full text-foreground leading-tight tracking-tight", roboto.className)}>
                  Tüm Dijital
                  <span className={cn("bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent ", roboto.className)}>
                  <span className="italic"> İş</span> Birliklerinizi Yönetin
                  </span>
                </h1>
                <p className="text-base md:text-lg text-center md:text-start self-center max-md:mx-auto !w-full text-muted-foreground md:max-w-[70%]">
                  Performans pazarlama kampanyalarını, influencer iş birliklerini ve affiliate programlarını yönetin, takip edin ve büyütün.
                </p>
                <div className="flex flex-row gap-3 md:gap-4 max-md:justify-center">
                  <Link href="/how-it-works">
                    <Button variant="outline" className="h-11 px-6">
                        Keşfedin
                    </Button>
                  </Link>
                  <Link href="/request-demo">
                    <Button className="h-11 px-6">
                      Deneyin
                    </Button>
                  </Link>
                </div>
              </motion.div>
              </div>
              {/* <CardSwap 
                 cardDistance={60}
                verticalDistance={70}
                delay={3000}
                pauseOnHover={false}
               >
                
                
                <Card className="p-0 m-0 overflow-hidden cursor-pointer"
                  onClick={() => {
                    router.push("/how-it-works/yayinci")
                  }}
                >
                  <CardHeader className="border-1 border-white/20 rounded-lg m-2 pt-1">
                    <CardTitle className="p-0 !m-0">
                      <h2 className="text-xl font-bold">Influencer</h2>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 m-0 ">
                    <Image src="/influencer.jpg" alt="Influencer" width={600} height={600} className="pt-4 w-full h-full object-cover scale-110" />
                  </CardContent>
                </Card>
          
                <Card className="p-0 m-0 overflow-hidden cursor-pointer"
                  onClick={() => {
                    router.push("/how-it-works/marka")
                  }}
                >
                  <CardHeader className="border-1 border-white/20 rounded-lg m-2 pt-1">
                    <CardTitle>
                      <h2 className="text-xl font-bold">Markalar</h2>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Image src="/brand.jpg" alt="Marka" width={600} height={600} className="pt-6 w-full h-full object-cover scale-115" />
                  </CardContent>
                </Card>

                <Card className="p-0 m-0 overflow-hidden cursor-pointer"
                  onClick={() => {
                    router.push("/how-it-works/ajans")
                  }}
                >
                  <CardHeader className="border-1 border-white/20 rounded-lg m-2 pt-1">
                    <CardTitle>
                      <h2 className="text-xl font-bold">Ajans / Yayıncı</h2>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Image src="/agency.jpg" alt="Ajans" width={600} height={600} className="pt-6 w-full h-full object-cover scale-115" />
                  </CardContent>
                </Card>
              </CardSwap> */}

              {/* Mockup Hero Section */}
              <div className="flex flex-row w-full md:w-[75%] h-full justify-center items-center">
                  <Image src="/mockups/ajans_3-right.png" alt="Mockup Hero" width={1000} height={1000} className="w-full h-full object-cover md:block hidden" />
                  <Image src="/mockups/inf_iphone_2-portrait.png" alt="Mockup Hero" width={1000} height={1000} className="w-full h-auto object-top md:hidden block mt-16" />
              </div>
              
              </div>


          </div>

          {/* Hero Visual Placeholder */}
          {/*<motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-muted to-muted/50 rounded-2xl p-8 md:p-12 shadow-2xl">
              <div className="bg-card rounded-xl p-6 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  Dashboard Preview 
                  <div className="md:col-span-2">
                    <div className="bg-muted rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-4 bg-muted-foreground/30 rounded w-32"></div>
                        <div className="h-4 bg-muted-foreground/30 rounded w-20"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 bg-muted-foreground/20 rounded w-full"></div>
                        <div className="h-3 bg-muted-foreground/20 rounded w-3/4"></div>
                        <div className="h-3 bg-muted-foreground/20 rounded w-1/2"></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 dark:bg-blue-950/50 rounded-lg p-3">
                        <div className="h-3 bg-blue-200 dark:bg-blue-800 rounded w-16 mb-2"></div>
                        <div className="h-6 bg-blue-300 dark:bg-blue-700 rounded w-12"></div>
                      </div>
                      <div className="bg-green-50 dark:bg-green-950/50 rounded-lg p-3">
                        <div className="h-3 bg-green-200 dark:bg-green-800 rounded w-16 mb-2"></div>
                        <div className="h-6 bg-green-300 dark:bg-green-700 rounded w-12"></div>
                      </div>
                    </div>
                  </div>
                  
                  Stats Preview
                  <div className="space-y-4">
                    <div className="bg-muted rounded-lg p-4">
                      <div className="h-3 bg-muted-foreground/30 rounded w-20 mb-2"></div>
                      <div className="h-8 bg-muted-foreground/40 rounded w-16"></div>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <div className="h-3 bg-muted-foreground/30 rounded w-24 mb-2"></div>
                      <div className="h-8 bg-muted-foreground/40 rounded w-20"></div>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <div className="h-3 bg-muted-foreground/30 rounded w-16 mb-2"></div>
                      <div className="h-8 bg-muted-foreground/40 rounded w-14"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>*/}
        </div>
      </div>
    </section>
  )
} 