"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Building2, 
  Users, 
  Briefcase,
  Target,
  TrendingUp,
  BarChart3,
  Link2,
  DollarSign,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"

export function HowItWorksSection() {
  const [activePersona, setActivePersona] = useState("marka")

  const personas = {
    marka: {
      icon: Building2,
      title: "MARKA",
      headline: "TÜM DİJİTAL İŞ BİRLİKLERİNİZ TEK PANELDEN YÖNETİN",
      subheadline: "ŞEFFAF, ÖLÇÜLEBİLİR VE OPTİMİZE EDİLEBİLEN BÜYÜME",
      color: "purple",
      process: [
        {
          step: 1,
          title: "Kampanya Oluşturma ve Hedef Belirleme",
          description: "Hedef kitlenizi tanımlayın ve kampanya parametrelerini belirleyin"
        },
        {
          step: 2,
          title: "Yayıncı/Influencer İş Birlikleri",
          description: "Uygun partnerlerle iş birliği kurun ve anlaşmaları yönetin"
        },
        {
          step: 3,
          title: "Gerçek Zamanlı Performans Takibi",
          description: "Kampanya performansını anlık olarak izleyin ve optimize edin"
        },
        {
          step: 4,
          title: "ROI, Kampanya ve Partner Bazlı Raporlama",
          description: "Detaylı analizlerle geri dönüş oranınızı maksimize edin"
        },
        {
          step: 5,
          title: "Otomatik Ödeme Akışı",
          description: "Performans bazlı ödemeleri otomatik olarak gerçekleştirin"
        }
      ],
      benefits: [
        "Komisyon yapılarını özelleştirme",
        "Sadece büyük pazaryerlerine bağımlı kalmadan satış artırma",
        "Marka sadakati ve uzun vadeli kazanım",
        "Ekstra komisyon maliyetlerinden kaçınma",
        "Yüksek trafikli platformlarda düşük maliyetli reklam",
        "Geleneksel ajanslara bağımlı kalmadan direkt influencer iş birliği",
        "Dinamik içerik entegrasyonları",
        "Uçtan uca funnel performans takibi"
      ],
      features: [
        "Detaylı Raporlama",
        "Kampanya Oluşturma",
        "Yayıncı/Influencer Listeleme",
        "User Management",
        "Partner Performans Analizi",
        "Ödeme/Hakediş Takibi",
        "Platform Entegrasyonları",
        "Multi-format Kampanya Yönetimi"
      ]
    },
    yayinci: {
      icon: Users,
      title: "YAYINCI/INFLUENCER",
      headline: "İLHAM VEREN İÇERİKLERLE KAZANÇ ELDE EDİN",
      subheadline: "ŞEFFAF, DÜZENLİ VE SÜRDÜRÜLEBİLİR GELİR MODELİ",
      color: "blue",
      process: [
        {
          step: 1,
          title: "Marka ve Kampanya Keşfi",
          description: "Size uygun markaları ve kampanyaları keşfedin"
        },
        {
          step: 2,
          title: "Ürün veya Kampanya Link Oluşturma",
          description: "Özel takip linklerinizi kolayca oluşturun"
        },
        {
          step: 3,
          title: "Link Yayınlama (İçerik)",
          description: "İçeriklerinizde linkleri paylaşın ve kitlenizle etkileşim kurun"
        },
        {
          step: 4,
          title: "Gerçek Zamanlı Performans Takibi",
          description: "Tıklanma ve dönüşüm oranlarınızı anlık takip edin"
        },
        {
          step: 5,
          title: "Detaylı Dönüşüm Raporları",
          description: "Hangi içeriklerin daha etkili olduğunu analiz edin"
        },
        {
          step: 6,
          title: "Otomatik Ödeme Akışı",
          description: "Kazançlarınızı düzenli olarak otomatik alın"
        }
      ],
      benefits: [
        "Yüzlerce markaya tek panelden ulaşma",
        "Özgün içeriklerle kazanç elde etme",
        "Kendi kitlesine uygun ürün paylaşma esnekliği",
        "Performans bazlı içerik stratejisi geliştirme",
        "Şeffaf ve güvenilir ödeme",
        "Ekstra bonus ve ödül sistemleri",
        "Gerçek zamanlı gelir takibi",
        "Mobil uygulama erişimi"
      ],
      features: [
        "Detaylı Raporlama",
        "Kampanya ve Ürün Arama",
        "Link Oluşturma ve Yönetimi",
        "Marka Listeleme",
        "Partner Performans Analizi",
        "Mobil App",
        "Ödeme/Hakediş Takibi"
      ]
    },
    ajans: {
      icon: Briefcase,
      title: "AJANS",
      headline: "TÜM MARKA İŞ BİRLİKLERİNİZ TEK PANELDE, TÜM KONTROL SİZDE",
      subheadline: "INFLUENCER NETWORK YÖNETİMİ VE PERFORMANS OPTİMİZASYONU",
      color: "green",
      process: [
        {
          step: 1,
          title: "Influencer Onboarding",
          description: "Influencer'larınızı platforma dahil edin ve yönetin"
        },
        {
          step: 2,
          title: "Marka ve Kampanya Keşfi",
          description: "Müşterileriniz için uygun fırsatları keşfedin"
        },
        {
          step: 3,
          title: "Influencer'a Özel Link Oluşturma",
          description: "Her influencer için özelleştirilmiş takip linkleri oluşturun"
        },
        {
          step: 4,
          title: "Influencer Kampanya İletişimi",
          description: "Kampanya detaylarını influencer'larınızla paylaşın"
        },
        {
          step: 5,
          title: "Gerçek Zamanlı Performans Takibi",
          description: "Tüm influencer'ların performansını tek panelden izleyin"
        },
        {
          step: 6,
          title: "Detaylı Dönüşüm Raporları",
          description: "Müşterilerinize sunmak üzere kapsamlı raporlar hazırlayın"
        },
        {
          step: 7,
          title: "Otomatik Ödeme Akışı",
          description: "Influencer ödemelerini otomatik olarak yönetin"
        }
      ],
      benefits: [
        "Merkezi influencer network yönetimi",
        "Çoklu marka kampanyalarını tek panelden yönetme",
        "Influencer performans karşılaştırması",
        "Otomatik raporlama ve faturalandırma",
        "Şeffaf komisyon takibi",
        "Ölçeklenebilir iş modeli",
        "Müşteri memnuniyeti artışı",
        "Operasyonel verimlilik"
      ],
      features: [
        "Detaylı Raporlama",
        "Kampanya ve Ürün Arama",
        "Link Oluşturma ve Yönetimi",
        "Marka Listeleme",
        "Marka Performans Analizi",
        "Influencer Onboarding",
        "Influencer Performans Analizi",
        "Mobil App",
        "Ödeme/Hakediş Takibi"
      ]
    }
  }

  const getColorClasses = (color: string) => {
    switch (color) {
      case "blue":
        return {
          bg: "border-2 border-[#C7C4E2]/30 dark:border-[#C7C4E2]/30",
          text: "text-[#C7C4E2] dark:text-[#C7C4E2]",
          border: "border-[#C7C4E2] dark:border-[#C7C4E2]",
          button: "bg-[#C7C4E2] hover:bg-[#C7C4E2] dark:bg-[#C7C4E2] dark:hover:bg-[#C7C4E2]"
        }
      case "green":
        return {
          bg: "border-2 border-[#F15A22]/30 dark:border-[#F15A22]/30",
          text: "text-[#F15A22] dark:text-[#F15A22]",
          border: "border-[#F15A22] dark:border-[#F15A22]",
          button: "bg-[#F15A22] hover:bg-[#F15A22] dark:bg-[#F15A22] dark:hover:bg-[#F15A22]"
        }
      case "purple":
        return {
          bg: "border-2 border-[#EDE937]/30 dark:border-[#EDE937]/30",
          text: "text-[#EDE937] dark:text-[#EDE937]",
          border: "border-[#EDE937] dark:border-[#EDE937]",
          button: "bg-[#EDE937] hover:bg-[#EDE937] dark:bg-[#EDE937] dark:hover:bg-[#EDE937]"
        }
      default:
        return {
          bg: "bg-muted",
          text: "text-muted-foreground",
          border: "border-border",
          button: "bg-secondary hover:bg-secondary/80"
        }
    }
  }

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-muted/50 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nasıl Çalışır?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Her kullanıcı tipi için özelleştirilmiş deneyim ve süreçler
          </p>
        </motion.div>

        {/* Persona Tabs */}
        <Tabs value={activePersona} onValueChange={setActivePersona} className="w-full">
          <TabsList className=" grid w-full max-md:grid-cols-1 grid-cols-3 h-48 md:h-20 mb-12 bg-muted shadow-lg rounded-xl p-2">
            {Object.entries(personas).map(([key, persona]) => {
              const colors = getColorClasses(persona.color)
              const Icon = persona.icon
              return (
                <TabsTrigger
                  key={key}
                  value={key}
                  className={`flex text-xl items-center space-x-2 py-4 px-6 rounded-lg transition-all duration-300 ${
                    activePersona === key 
                      ? `${colors.bg} ${colors.text} shadow-md` 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-semibold">{persona.title}</span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {Object.entries(personas).map(([key, persona]) => {
            const colors = getColorClasses(persona.color)
            return (
              <TabsContent key={key} value={key} className="mt-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Persona Header */}
                    <div className={`${colors.bg} rounded-3xl p-8 md:p-12 mb-12`}>
                      <div className="text-center">
                        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                          {persona.headline}
                        </h3>
                        <p className="text-xl text-muted-foreground mb-0">
                          {persona.subheadline}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                      {/* Process Flow */}
                      <div>
                        <h4 className="text-2xl font-bold text-foreground mb-8">Süreç Akışı</h4>
                        <div className="space-y-6">
                          {persona.process.map((step, index) => (
                            <motion.div
                              key={step.step}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                              viewport={{ once: true }}
                              className="flex items-start space-x-4"
                            >
                              <div className={`${colors.bg} ${colors.border} border-2 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0`}>
                                <span className={`${colors.text} font-bold text-sm`}>
                                  {step.step}
                                </span>
                              </div>
                              <div>
                                <h5 className="font-semibold text-foreground mb-2">
                                  {step.title}
                                </h5>
                                <p className="text-muted-foreground text-sm">
                                  {step.description}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Benefits & Features */}
                      <div className="space-y-8">
                        {/* Key Benefits */}
                        <div>
                          <h4 className="text-2xl font-bold text-foreground mb-6">Temel Faydalar</h4>
                          <div className="grid grid-cols-1 gap-3">
                            {persona.benefits.slice(0, 6).map((benefit, index) => (
                              <motion.div
                                key={benefit}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="flex items-center space-x-3"
                              >
                                <CheckCircle className={`h-5 w-5 ${colors.text} flex-shrink-0`} />
                                <span className="text-muted-foreground text-sm">{benefit}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Core Features */}
                        <div>
                          <h4 className="text-2xl font-bold text-foreground mb-6">Temel Özellikler</h4>
                          <div className="grid grid-cols-2 gap-3">
                            {persona.features.map((feature, index) => (
                              <motion.div
                                key={feature}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className={`${colors.bg} rounded-lg p-3 text-center`}
                              >
                                <span className="text-muted-foreground text-sm font-medium">
                                  {feature}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="pt-6">
                          <Link href={`/how-it-works/${key}`}>
                          <Button 
                            size="lg" 
                            className={`w-full ${colors.button} text-white`}
                          >
                            {persona.title} Olarak Başlayın
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
            )
          })}
        </Tabs>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl p-8 md:p-12 text-center "
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Hangi Rolde Olursanız Olun, MDZN Partners Yanınızda
          </h3>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Dijital iş birliklerinizi bir sonraki seviyeye taşımaya hazır mısınız?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Demo Talep Et
            </Button>
            <Button size="lg" className="bg-[#a3a2ca] hover:bg-[#a3a2ca]/90 text-white">
              Hemen Başla
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 