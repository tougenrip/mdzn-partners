"use client"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Briefcase, 
  Users, 
  Building,
  Target,
  TrendingUp,
  BarChart3,
  Link2,
  DollarSign,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle,
  Clock,
  Star,
  Globe,
  Smartphone,
  FileText,
  UserCheck,
  CreditCard,
  Settings,
  Network,
  Award,
  Building2,
  Camera,
  Video,
  MessageCircle
} from "lucide-react"
import Link from "next/link"
import { Roboto_Serif } from "next/font/google"
import Lightning from "@/components/rb/backgrounds/Lightning/Lightning"
import Threads from "@/components/rb/backgrounds/Threads/Threads"
import { cn } from "@/lib/utils"
import { ProcessStepsScroll } from "@/components/process-steps-scroll"
import { CtaSection } from "@/components/cta-section"
import Image from "next/image"
import { StickyImageShowcase } from "@/components/sticky-image-showcase"

const robotoSerif = Roboto_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto-serif",
})


export default function HowItWorksPage() {
  const [activeTab, setActiveTab] = useState("ajans")
  // Ajans data
  const ajansProcessSteps = [
    {
      step: "YETENEK",
      title: "Yetenek",
      description: "Portföyünüzdeki tüm içerik üreticilerini platformla dahil edin ve yönetin.",
      iconName: "Users"
    },
    {
      step: "MARKA VE KAMPANYA", 
      title: "Marka ve Kampanya",
      description: "Portföyünüze uygun markaları ve kampanyaları keşfedin.",
      iconName: "Target"
    },
    {
      step: "İŞ BİRLİĞİ",
      title: "İş Birliği",
      description: "Influencerlarınıza özel ürün veya kampanya linkleri oluşturun ve yönetin.",
      iconName: "Link2"
    },
    {
      step: "PERFORMANS",
      title: "Performans",
      description: "Dönüşümler, satış rakamları ve tüm aksiyon verilerini her bir influencer için gerçek zamanlı olarak takip edin.",
      iconName: "BarChart3"
    },
    {
      step: "DÖNÜŞÜM",
      title: "Dönüşüm",
      description: "Influencerlarınızın; kampanya, marka, ürün ve içerik bazında ayrıntılı raporları ile etki alanlarını analiz edin.",
      iconName: "TrendingUp"
    },
    {
      step: "GELİR KAZANIMI",
      title: "Gelir Kazanımı",
      description: "Kazançlarınızı düzenli olarak otomatik alın. Tüm işlemler şeffaf ve takip edilebilir.",
      iconName: "DollarSign"
    }
  ]

  const ajansModules = [
    {
      icon: BarChart3,
      title: "Raporlama",
      description: "Tüm influencer performanslarının tek panelde analizi",
      color: "text-blue-600"
    },
    {
      icon: Target,
      title: "Kampanya ve Ürün",
      description: "Yüzlerce markaya tek panelden ulaşarak doğrudan iş birliği fırsatları yaratma",
      color: "text-green-600"
    },
    {
      icon: Award,
      title: "Yetenek Yönetimi",
      description: "Tıklama, satış ve dönüşüm oranlarına göre içerik stratejisi geliştirme imkanı",
      color: "text-purple-600"
    },
    {
      icon: Link2,
      title: "Link Yönetimi",
      description: "Şeffaf ve güvenilir ödeme",
      color: "text-orange-600"
    },
    {
      icon: FileText,
      title: "Marka Listeleme",
      description: "Komisyona ek özel ödül ve bonus kazanımları ile ekstra gelir modellerinden faydalanın",
      color: "text-indigo-600"
    },
    {
      icon: TrendingUp,
      title: "Performans Analizi",
      description: "Gerçek zamanlı gelir takibi ile performansı kolayca izleme",
      color: "text-pink-600"
    },
    {
      icon: DollarSign,
      title: "Kazanç Takibi",
      description: "Kampanya-Ürün-Yayıncı detaylarında raporlama imkanı",
      color: "text-teal-600"
    },
    {
      icon: Smartphone,
      title: "Mobil App (Yakında)",
      description: "Geleneksel ajans akışları ve operasyonlarına bağımlı kalmadan verimli iş birliği yapma fırsatı",
      color: "text-cyan-600"
    }
  ]

  const ajansShowcaseItems = [
    {
      id: "panel",
      title: "Tek panelde performans",
      description:
        "Yüzlerce markaya tek panelden ulaşarak doğrudan iş birliği fırsatları yaratın.",
      image: "/mockups/ajans-front.png",
      alt: "Ajans yönetim paneli",
      features: [
        "Tıklama, satış ve dönüşüm oranlarına göre strateji geliştirme",
        "Gerçek zamanlı paneller",
        "Kampanya-Ürün-Yayıncı bazında raporlama",
      ],
    },
    {
      id: "odeme",
      title: "Şeffaf ve güvenilir ödeme",
      description:
        "Komisyona ek özel ödül ve bonuslarla ekstra gelir modellerinden faydalanın.",
      image: "/mockups/ajans_2-front.png",
      alt: "Ödeme ve faturalandırma",
      features: [
        "Otomatik faturalandırma",
        "Zamanında ödeme",
        "Detaylı gelir raporları",
      ],
    },
    {
      id: "mobil",
      title: "Mobil yönetim",
      description:
        "Mobil uygulama üzerinden kolay link yönetimi ve kazanç görüntüleme.",
      image: "/mockups/ajans_3-front.png",
      alt: "Mobil uygulama",
      features: [
        "Anlık bildirimler",
        "Hızlı bağlantı oluşturma",
        "Gelir takibi",
      ],
    },
  ]

  // Marka data
  const markaProcessSteps = [
    {
      step: "KAMPANYA",
      title: "Kampanya Oluşturma ve Hedef Belirleme",
      description: "Bütçe, süre ve başarı metrikleri tanımlayın.",
      iconName: "Target"
    },
    {
      step: "İŞ BİRLİĞİ", 
      title: "İş Birliği",
      description: "Markanıza uygun yayıncı ve influencer iş birlikleri ile kampanyanız yayınlansın.",
      iconName: "Users"
    },
    {
      step: "PERFORMANS",
      title: "Performans",
      description: "Tıklamalar, dönüşüm oranları, satış rakamları ve tüm aksiyon verilerini gerçek zamanlı olarak takip edin.",
      iconName: "BarChart3"
    },
    {
      step: "ROI",
      title: "ROI",
      description: "Her kampanya, her partner ve her ürün bazında ayrıntılı raporlar alın.",
      iconName: "DollarSign"
    },
    {
      step: "KOLAY ÖDEME",
      title: "Kolay Ödeme",
      description: "Manuel işlem yükü olmadan, şeffaf ve güvenilir bir ödeme sistemi.",
      iconName: "CreditCard"
    }
  ]

  const markaModules = [
    {
      icon: BarChart3,
      title: "Raporlama",
      description: "Komisyon yapıları özelleştirme ve performansa göre ödül modeli",
      color: "text-blue-600"
    },
    {
      icon: Briefcase,
      title: "Kampanya",
      description: "Sadece büyük pazaryerlerine bağımlı kalmadan satışları arttırma kabiliyeti",
      color: "text-green-600"
    },
    {
      icon: FileText,
      title: "Yayıncı Listeleme",
      description: "Marka sadakati ve uzun vadeli kazanım",
      color: "text-purple-600"
    },
    {
      icon: UserCheck,
      title: "Kullanıcı Yönetimi",
      description: "Ekstra komisyon ve stopaj maliyetlerinden kaçınma",
      color: "text-orange-600"
    },
    {
      icon: TrendingUp,
      title: "Performans Analizi",
      description: "Maşkolk, Mynet, Onedio gibi yüksek trafikli platformlarda düşük maliyetli reklam imkanı",
      color: "text-indigo-600"
    },
    {
      icon: Clock,
      title: "Hakediş Takibi",
      description: "Geleneksel ajanslara ve komisyonlarına bağımlı kalmadan direkt Influencerlar ile iş birliği yapma fırsatı",
      color: "text-pink-600"
    },
    {
      icon: Settings,
      title: "Entegrasyon",
      description: "Kampanya-Ürün-Yayıncı detaylarında raporlama imkanı",
      color: "text-teal-600"
    }
  ]

  const markaShowcaseItems = [
    {
      id: "raporlama",
      title: "Şeffaf raporlama",
      description:
        "Her kampanya, partner ve ürün bazında ayrıntılı raporlar ile ROI'yi yönetin.",
      image: "/mockups/anasayfa-front.png",
      alt: "Raporlama paneli",
      features: [
        "Gerçek zamanlı performans takibi",
        "ROI ve dönüşüm analizleri",
        "Kampanya-Ürün-Yayıncı detayları",
      ],
    },
    {
      id: "odeme",
      title: "Kolay ödeme",
      description:
        "Manuel işlem yükü olmadan, şeffaf ve güvenilir bir ödeme sistemi.",
      image: "/mockups/marka-front.png",
      alt: "Ödeme ve hakedişler",
      features: [
        "Otomatik hakediş takibi",
        "Şeffaf komisyon hesaplama",
        "Zamanında ödeme",
      ],
    },
    {
      id: "performans",
      title: "Optimize edilebilir performans",
      description:
        "Gelişmiş hedefleme ve segmentasyon ile bütçenizi verimli kullanın.",
      image: "/mockups/marka_2-front.png",
      alt: "Performans analizi",
      features: [
        "Hedefleme ve segmentasyon",
        "Yayıncı listeleme ve seçim",
        "Performans bazlı ödül modeli",
      ],
    },
  ]

  // Yayıncı data
  const yayinciProcessSteps = [
    {
      step: "MARKA VE KAMPANYA",
      title: "Marka ve Kampanya",
      description: "Size uygun markaları ve kampanyaları keşfedin.",
      iconName: "Target"
    },
    {
      step: "İŞ BİRLİĞİ", 
      title: "İş Birliği",
      description: "Özel takip linklerinizi kolayca oluşturun. Her ürün ve kampanya için size özel referans kodları ve linkler üretin.",
      iconName: "Link2"
    },
    {
      step: "İÇERİK",
      title: "İçerik",
      description: "Tüm özgün içeriklerinizde (Post, Story, Reels, Blog, Vlog) linkleri paylaşın ve kitlenizle etkileşimi kurun.",
      iconName: "Camera"
    },
    {
      step: "PERFORMANS",
      title: "Performans",
      description: "Tıklanma ve dönüşüm oranlarınızı anlık bir bir içeriğiniz ve linkiniz için takip edin.",
      iconName: "BarChart3"
    },
    {
      step: "DÖNÜŞÜM",
      title: "Dönüşüm",
      description: "Hangi içeriklerin daha etkili olduğunu analiz edin. İçerik türleri, yayınlama zamanları, hedef kitle segmentleri...",
      iconName: "TrendingUp"
    },
    {
      step: "GELİR KAZANIMI",
      title: "Gelir Kazanımı",
      description: "Kazançlarınızı düzenli olarak otomatik alın. Tüm işlemler şeffaf ve takip edilebilir",
      iconName: "DollarSign"
    }
  ]

  const yayinciModules = [
    {
      icon: BarChart3,
      title: "Raporlama",
      description: "Yüzlerce markaya tek panelden ulaşarak doğrudan iş birliği fırsatları yaratma",
      color: "text-blue-600"
    },
    {
      icon: Briefcase,
      title: "Kampanya ve Ürün",
      description: "Özgün içeriklerle kazanç elde etme ve kendi kitlesine uygun ürünleri paylaşma esnekliği",
      color: "text-green-600"
    },
    {
      icon: Link2,
      title: "Link Yönetimi",
      description: "Tıklama, satış ve dönüşüm oranlarına göre içerik stratejisi geliştirme imkanı",
      color: "text-purple-600"
    },
    {
      icon: FileText,
      title: "Marka Listeleme",
      description: "Şeffaf ve güvenilir ödeme",
      color: "text-orange-600"
    },
    {
      icon: TrendingUp,
      title: "Performans Analizi",
      description: "Komisyona ek özel ödül ve bonus kazanımları ile ekstra gelir modellerinden faydalanın",
      color: "text-indigo-600"
    },
    {
      icon: DollarSign,
      title: "Kazanç Takibi",
      description: "Gerçek zamanlı gelir takibi ile performansı kolayca izleme",
      color: "text-pink-600"
    },
    {
      icon: Smartphone,
      title: "Mobil App (Yakında)",
      description: "Mobil uygulama üzerinden kolay link yönetimi ve kazanç görüntüleme",
      color: "text-teal-600"
    }
  ]

  const yayinciShowcaseItems = [
    {
      id: "isbirligi",
      title: "Doğrudan iş birliği",
      description:
        "Yüzlerce markaya tek panelden ulaşarak doğrudan iş birliği fırsatları yaratın.",
      image: "/mockups/inf_iphone-portrait.png",
      alt: "Yayıncı paneli",
      features: [
        "Özgün içeriklerle kazanç",
        "Kitleye uygun ürün paylaşımı",
        "Performans odaklı içerik",
      ],
    },
    {
      id: "odeme",
      title: "Şeffaf ödeme",
      description:
        "Komisyona ek ödül ve bonuslarla şeffaf ve güvenilir ödeme.",
      image: "/mockups/inf_iphone_2-portrait.png",
      alt: "Ödeme ve bonuslar",
      features: [
        "Otomatik gelir hesaplama",
        "Şeffaf kazanç takibi",
        "Zamanında ödeme",
      ],
    },
    {
      id: "gelir",
      title: "Gerçek zamanlı gelir",
      description:
        "Gerçek zamanlı gelir takibi ve mobil uygulama üzerinden yönetim.",
      image: "/mockups/inf_iphone-portrait.png",
      alt: "Gelir takibi",
      features: [
        "Anlık performans izleme",
        "Mobil link yönetimi",
        "Kolay kazanç görüntüleme",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[calc(100vh-12rem)] bg-black text-white flex items-center justify-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8">
              <span className="text-[#f15922]">Nasıl</span>
              <span className="block text-white">Çalışır</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed mb-12">
              MDZN Partners platformunun her bir kullanıcı grubu için özel olarak tasarlanmış çözümlerini keşfedin.
            </p>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs defaultValue="ajans" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 h-max mb-16">
                <TabsTrigger 
                  value="ajans" 
                  className="text-lg font-semibold data-[state=active]:bg-[#f15922] data-[state=active]:text-white data-[state=active]:border-[#f15922]"
                >
                  Ajans
                </TabsTrigger>
                <TabsTrigger 
                  value="marka" 
                  className="text-lg font-semibold data-[state=active]:bg-[#ede837] data-[state=active]:text-black data-[state=active]:border-[#ede837]"
                >
                  Marka
                </TabsTrigger>
                <TabsTrigger 
                  value="yayinci" 
                  className="text-lg font-semibold data-[state=active]:bg-[#c6c3e1] data-[state=active]:text-black data-[state=active]:border-[#c6c3e1]"
                >
                  Yayıncı
                </TabsTrigger>
              </TabsList>

              {/* Ajans Tab */}
              <TabsContent value="ajans" className="space-y-20">
                {/* Ajans Hero */}
                <div className="relative min-h-[60vh] bg-black text-white overflow-hidden flex items-center [mask-image:linear-gradient(to_bottom,black_0%,black_80%,transparent_96%,transparent_100%)]">
                  <Threads
                    amplitude={.5}
                    distance={1.5}
                    color={[241, 89, 34]}
                    className="absolute top-0 left-0 w-full h-full"
                  />
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                      <div className="space-y-8">
                        <h2 className="text-6xl md:text-7xl lg:text-8xl text-[#f15922] leading-tight">
                          <span className={cn("block text-[#f15922] font-semibold !italic", robotoSerif.className)}>Ajans</span>
                          <span className="block text-white font-light">Çözümleri</span>
                        </h2>
                      </div>
                      
                      <div className="space-y-8">
                        <p className="text-xl md:text-2xl text-white/80 leading-relaxed">
                          MDZN Connect; marka kampanyalarını, içerik üretici brieflerini ve influencer performans takibini 
                          tek platformda birleştirerek ajansların operasyonlarını daha verimli hale getirir.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <Button size="lg" className="bg-[#f15922] hover:bg-[#f15922]/80 text-white border-0 px-8 py-4 text-lg font-semibold" asChild>
                            <Link href="/request-demo">
                              Demo Talep Et
                              <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                          </Button>
                          <Button size="lg" variant="outline" className="border-[#f15922] text-[#f15922] hover:bg-[#f15922]/10 px-8 py-4 text-lg" asChild>
                            <Link href="/contact">
                              İletişime Geç
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ajans Process Flow */}
                <div className="py-24 text-white">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                      <h3 className="text-5xl md:text-6xl font-bold mb-8 text-white">
                        Ajans Operasyonları
                      </h3>
                      <p className="text-xl text-[#f15922] mb-12">
                        6 adımda • Merkezi Kontrol • Otomatik Raporlama
                      </p>
                    </div>

                    <ProcessStepsScroll 
                      steps={ajansProcessSteps}
                      themeColor="#f15922"
                      showNumbers={true}
                      className="pb-8"
                    />
                  </div>
                </div>

                {/* Ajans Showcase */}
                <div className="py-20 bg-black">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        AJANSLAR İÇİN ÇOK MÜŞTERİLİ YÖNETİM PANELİ
                      </h3>
                      <p className="text-xl text-[#f15922] max-w-4xl mx-auto">
                        Tüm müşterilerinizin kampanyalarını tek panelden yönetin. Raporlama, faturalandırma ve
                        performans takibi ile ajans operasyonlarınızı otomatikleştirin.
                      </p>
                    </div>
                  </div>

                  <StickyImageShowcase items={ajansShowcaseItems} themeColor="#f15922" />
                </div>

                {/* Ajans Modules */}
                <div className="py-16 bg-black w-full">
                  <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                      <h3 className="text-4xl font-bold text-white mb-4">
                        Modüller
                      </h3>
                    </div>

                    <div className="pb-4">
                      <div className="flex flex-row flex-wrap space-x-4 justify-center">
                        {ajansModules.map((module, index) => {
                          const Icon = module.icon
                          return (
                            <Card key={index} className="flex-shrink-0 w-42 border border-[#f15922]/20 bg-black hover:border-[#f15922]/40 transition-all duration-300">
                              <CardContent className="p-4 text-center">
                                <div className="inline-flex items-center justify-center w-20 h-20 border border-[#f15922] rounded-lg mb-3">
                                  <Icon className="h-10 w-10 text-[#f15922]" />
                                </div>
                                <h4 className="text-lg text-white">
                                  {module.title}
                                </h4>
                              </CardContent>
                            </Card>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Marka Tab */}
              <TabsContent value="marka" className="space-y-20">
                {/* Marka Hero */}
                <div className="relative min-h-[60vh] bg-black text-white overflow-hidden flex items-center [mask-image:linear-gradient(to_bottom,black_0%,black_80%,transparent_96%,transparent_100%)]">
                  <Threads
                    amplitude={.5}
                    distance={1.5}
                    color={[241, 89, 34]}
                    className="absolute top-0 left-0 w-full h-full"
                  />
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                      <div className="space-y-8">
                        <h2 className="text-6xl md:text-7xl lg:text-8xl text-[#ede837] leading-tight">
                          <span className={cn("block text-[#ede837] font-semibold !italic", robotoSerif.className)}>Marka</span>
                          <span className="block text-white font-light">Platformu</span>
                        </h2>
                      </div>
                      
                      <div className="space-y-8">
                        <p className="text-xl md:text-2xl text-white/80 leading-relaxed">
                          MDZN Connect, influencer ve medya iş birliklerinizi tek platformda birleştirerek 
                          performans odaklı büyümeyi sürdürülebilir hale getirir.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <Button size="lg" className="bg-[#ede837] hover:bg-[#ede837]/80 text-black border-0 px-8 py-4 text-lg font-semibold" asChild>
                            <Link href="/request-demo">
                              Demo Talep Et
                              <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                          </Button>
                          <Button size="lg" variant="outline" className="border-[#ede837] text-[#ede837] hover:bg-[#ede837]/10 px-8 py-4 text-lg" asChild>
                            <Link href="/contact">
                              İletişime Geç
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Marka Process Flow */}
                <div className="py-24 text-white">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                      <h3 className="text-5xl md:text-6xl font-bold mb-8 text-white">
                        Kampanyadan Ödemeye
                      </h3>
                      <p className="text-xl text-[#ede837] mb-12">
                        Tüm süreç 5 adımda • Otomatik • Şeffaf • Ölçülebilir
                      </p>
                    </div>

                    <ProcessStepsScroll 
                      steps={markaProcessSteps}
                      themeColor="#ede837"
                      showNumbers={false}
                      className="pb-8"
                    />
                  </div>
                </div>

                {/* Marka Showcase */}
                <div className="py-20 bg-black">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        TÜM DİJİTAL İŞ BİRLİKLERİNİZ TEK PANELDEN YÖNETİN VE İYİLEŞTİRİN
                      </h3>
                      <p className="text-xl text-[#ede837] max-w-4xl mx-auto">
                        Kampanya yönetiminden performans analizine, ödeme sisteminden raporlamaya kadar 
                        tüm süreçler seamless bir deneyim sunar.
                      </p>
                    </div>
                  </div>

                  <StickyImageShowcase items={markaShowcaseItems} themeColor="#ede837" />
                </div>

                {/* Marka Modules */}
                <div className="py-16 bg-black w-full">
                  <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                      <h3 className="text-4xl font-bold text-white mb-4">
                        Modüller
                      </h3>
                    </div>

                    <div className="pb-4">
                      <div className="flex flex-row max-md:flex-wrap space-x-4 gap-4 justify-center">
                        {markaModules.map((module, index) => {
                          const Icon = module.icon
                          return (
                            <Card key={index} className="flex-shrink-0 w-42 border border-[#ede837]/20 bg-black hover:border-[#ede837]/40 transition-all duration-300">
                              <CardContent className="p-4 text-center">
                                <div className="inline-flex items-center justify-center w-20 h-20 border border-[#ede837] rounded-lg mb-3">
                                  <Icon className="h-10 w-10 text-[#ede837]" />
                                </div>
                                <h4 className="text-lg text-white">
                                  {module.title}
                                </h4>
                              </CardContent>
                            </Card>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Yayıncı Tab */}
              <TabsContent value="yayinci" className="space-y-20">
                {/* Yayıncı Hero */}
                <div className="relative min-h-[60vh] bg-black text-white overflow-hidden flex items-center [mask-image:linear-gradient(to_bottom,black_0%,black_80%,transparent_96%,transparent_100%)]">
                  <Threads
                    amplitude={.5}
                    distance={1.5}
                    color={[241, 89, 34]}
                    className="absolute top-0 left-0 w-full h-full"
                  />
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                      <div className="space-y-8">
                        <h2 className="text-6xl md:text-7xl lg:text-8xl text-[#c6c3e1] leading-tight">
                          <span className={cn("block text-[#c6c3e1] font-semibold !italic", robotoSerif.className)}>İçerik</span>
                          <span className="block text-white font-light">Üreticileri</span>
                        </h2>
                      </div>
                      
                      <div className="space-y-8">
                        <p className="text-xl md:text-2xl text-white/80 leading-relaxed">
                          MDZN Connect, tüm süreçleri tek platformda birleştirerek içerik üreticilerine 
                          otomasyon, şeffaflık ve sürdürülebilir kazanç modelleri sunar.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <Button size="lg" className="bg-[#c6c3e1] hover:bg-[#c6c3e1]/80 text-black border-0 px-8 py-4 text-lg font-semibold" asChild>
                            <Link href="/request-demo">
                              Hemen Başla
                              <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                          </Button>
                          <Button size="lg" variant="outline" className="border-[#c6c3e1] text-[#c6c3e1] hover:bg-[#c6c3e1]/10 px-8 py-4 text-lg" asChild>
                            <Link href="/contact">
                              Daha Fazla Bilgi
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Yayıncı Process Flow */}
                <div className="py-24 text-white">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                      <h3 className="text-5xl md:text-6xl font-bold mb-8 text-white">
                        İçerikten Kazanca
                      </h3>
                      <p className="text-xl text-[#c6c3e1] mb-12">
                        6 adımda • Otomatik • Şeffaf • Sürdürülebilir
                      </p>
                    </div>

                    <ProcessStepsScroll 
                      steps={yayinciProcessSteps}
                      themeColor="#c6c3e1"
                      showNumbers={true}
                      className="pb-8"
                    />
                  </div>
                </div>

                {/* Yayıncı Showcase */}
                <div className="py-20 bg-black">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        İÇERİK ÜRETİCİLERİ İÇİN GELİŞTİRİLMİŞ PLATFORM
                      </h3>
                      <p className="text-xl text-[#c6c3e1] max-w-4xl mx-auto">
                        Her içerik türü için özel link yönetimi, gerçek zamanlı performans takibi ve 
                        otomatik gelir hesaplama ile zamanınızı içerik üretmeye odaklayın.
                      </p>
                    </div>
                  </div>

                  <StickyImageShowcase items={yayinciShowcaseItems} themeColor="#c6c3e1" />
                </div>

                {/* Yayıncı Modules */}
                <div className="py-16 bg-black w-full">
                  <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                      <h3 className="text-4xl font-bold text-white mb-4">
                        Modüller
                      </h3>
                    </div>

                    <div className="pb-4">
                      <div className="flex flex-row flex-wrap space-x-4 justify-center">
                        {yayinciModules.map((module, index) => {
                          const Icon = module.icon
                          return (
                            <Card key={index} className="flex-shrink-0 w-42 border border-[#c6c3e1]/20 bg-black hover:border-[#c6c3e1]/40 transition-all duration-300">
                              <CardContent className="p-4 text-center">
                                <div className="inline-flex items-center justify-center w-20 h-20 border border-[#c6c3e1] rounded-lg mb-3">
                                  <Icon className="h-10 w-10 text-[#c6c3e1]" />
                                </div>
                                <h4 className="text-lg text-white">
                                  {module.title}
                                </h4>
                              </CardContent>
                            </Card>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Types */}
                <div className="py-20 bg-black">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Tüm İçerik Türlerinizde Kazanç Elde Edin
                      </h3>
                      <p className="text-xl text-[#c6c3e1]">
                        Her platform ve içerik türü için optimize edilmiş çözümler
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      <Card className="text-center border border-[#c6c3e1]/20 bg-black hover:border-[#c6c3e1]/40 transition-all duration-300">
                        <CardContent className="p-6">
                          <Camera className="h-12 w-12 text-[#c6c3e1] mx-auto mb-4" />
                          <h4 className="font-semibold text-white mb-2">Instagram Post</h4>
                          <p className="text-white/70 text-sm">Fotoğraf ve carousel paylaşımları</p>
                        </CardContent>
                      </Card>
                      <Card className="text-center border border-[#c6c3e1]/20 bg-black hover:border-[#c6c3e1]/40 transition-all duration-300">
                        <CardContent className="p-6">
                          <MessageCircle className="h-12 w-12 text-[#c6c3e1] mx-auto mb-4" />
                          <h4 className="font-semibold text-white mb-2">Stories</h4>
                          <p className="text-white/70 text-sm">Geçici içerik paylaşımları</p>
                        </CardContent>
                      </Card>
                      <Card className="text-center border border-[#c6c3e1]/20 bg-black hover:border-[#c6c3e1]/40 transition-all duration-300">
                        <CardContent className="p-6">
                          <Video className="h-12 w-12 text-[#c6c3e1] mx-auto mb-4" />
                          <h4 className="font-semibold text-white mb-2">Reels & TikTok</h4>
                          <p className="text-white/70 text-sm">Kısa video içerikleri</p>
                        </CardContent>
                      </Card>
                      <Card className="text-center border border-[#c6c3e1]/20 bg-black hover:border-[#c6c3e1]/40 transition-all duration-300">
                        <CardContent className="p-6">
                          <FileText className="h-12 w-12 text-[#c6c3e1] mx-auto mb-4" />
                          <h4 className="font-semibold text-white mb-2">Blog & Vlog</h4>
                          <p className="text-white/70 text-sm">Uzun form içerikler</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* CTA Section */}
        <CtaSection />
      </main>
      
      <Footer />
    </div>
  )
} 