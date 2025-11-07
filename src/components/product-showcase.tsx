"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, 
  Link2, 
  Settings, 
  Users, 
  Package,
  Smartphone,
  Zap,
  Shield,
  TrendingUp,
  ArrowRight
} from "lucide-react"
import { useRouter } from "next/navigation"

export function ProductShowcase() {
  const router = useRouter()
  const products = [
    {
      name: "MDZN Connect",
      description: "Dijital iş birliklerinizi tek platformda yönetin",
      badge: "Ana Ürün",
      features: [
        { icon: BarChart3, name: "Raporlar", description: "Detaylı performans analizi" },
        { icon: Link2, name: "Link Generate", description: "Otomatik link oluşturma" },
        { icon: Settings, name: "Link Management", description: "Merkezi link yönetimi" },
        { icon: Users, name: "User Management", description: "Kullanıcı ve yetki yönetimi" },
        { icon: Package, name: "Product Widget", description: "Ürün entegrasyon araçları" }
      ],
      color: "blue"
    },
    {
      name: "MDZN Suite",
      description: "Gelişmiş analitik ve optimizasyon araçları",
      badge: "Yakında",
      features: [
        { icon: TrendingUp, name: "Advanced Analytics", description: "Gelişmiş veri analizi" },
        { icon: Zap, name: "Auto Optimization", description: "Otomatik performans optimizasyonu" },
        { icon: Shield, name: "Fraud Detection", description: "Sahte trafik tespiti" }
      ],
      color: "purple"
    },
    {
      name: "MDZN Fanuka",
      description: "Mobil-first influencer collaboration platform",
      badge: "Yakında",
      features: [
        { icon: Smartphone, name: "Mobile App", description: "Mobil uygulama desteği" },
        { icon: Users, name: "Influencer Network", description: "Geniş influencer ağı" },
        { icon: BarChart3, name: "Content Analytics", description: "İçerik performans analizi" }
      ],
      color: "green"
    }
  ]

  const getColorClasses = (color: string) => {
    switch (color) {
      case "blue":
        return {
          badge: "bg-yayinciPrimary text-yayinciSecondary dark:bg-yayinciPrimary dark:text-yayinciSecondary",
          gradient: "from-yayinciPrimary to-yayinciSecondary dark:from-yayinciPrimary dark:to-yayinciSecondary",
          icon: "text-yayinciPrimary dark:text-yayinciPrimary",
          button: "bg-yayinciPrimary hover:bg-yayinciPrimary text-yayinciSecondary dark:bg-yayinciPrimary dark:hover:bg-yayinciPrimary dark:hover:text-yayinciSecondary"
        }
      case "green":
        return {
          badge: "bg-ajansPrimary text-ajansSecondary dark:bg-ajansPrimary dark:text-ajansSecondary",
          gradient: "from-ajansPrimary to-ajansSecondary dark:from-ajansPrimary dark:to-ajansSecondary",
          icon: "text-ajansPrimary dark:text-ajansPrimary",
          button: "bg-ajansPrimary hover:bg-ajansPrimary text-ajansSecondary dark:bg-ajansPrimary dark:hover:bg-ajansPrimary dark:hover:text-ajansSecondary"
        }
      case "purple":
        return {
          badge: "bg-markaPrimary text-markaSecondary dark:bg-markaPrimary dark:text-markaSecondary",
          gradient: "from-markaPrimary to-markaSecondary dark:from-markaPrimary dark:to-markaSecondary",
          icon: "text-markaPrimary dark:text-markaPrimary",
          button: "bg-markaPrimary hover:bg-markaPrimary text-markaSecondary dark:bg-markaPrimary dark:hover:bg-markaPrimary dark:hover:text-markaSecondary"
        }
      default:
        return {
          badge: "bg-muted text-muted-foreground",
          gradient: "from-muted/50 to-muted",
          icon: "text-muted-foreground",
          button: "bg-secondary hover:bg-secondary/80"
        }
    }
  }

  return (
    <section id="solutions" className="py-20 bg-background">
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
            Güçlü Ürün Ekosistemi
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            İhtiyaçlarınıza özel tasarlanmış, entegre çözümlerle dijital iş birliklerinizi 
            bir sonraki seviyeye taşıyın.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => {
            const colors = getColorClasses(product.color)
            return (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl py-0 transition-shadow duration-300 border-0 shadow-lg flex flex-col justify-between">
                  <CardHeader className={`bg-gradient-to-br ${colors.gradient} rounded-t-lg py-5`}>
                    <div className="flex items-center justify-between">
                      <Badge className={colors.badge}>
                        {product.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl text-slate-900 font-bold">
                      {product.name}
                    </CardTitle>
                    <CardDescription className="text-slate-700 text-base">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col">
                    <div className="space-y-4 mb-6">
                      {product.features.map((feature, featureIndex) => (
                        <motion.div
                          key={feature.name}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start space-x-3"
                        >
                          <div className={`bg-gradient-to-br ${colors.gradient} rounded-lg p-2`}>
                            <feature.icon className={`h-5 w-5 text-slate-900`} />
                          </div>
                          <div>
                            <h4 className="font-semibold text-card-foreground text-sm">
                              {feature.name}
                            </h4>
                            <p className="text-muted-foreground text-sm">
                              {feature.description}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="my-5">
                    <Button 
                      className={`w-full ${colors.button} text-white cursor-pointer`}
                      disabled={product.badge === "Yakında"}
                      onClick={() => {
                        if (product.badge !== "Yakında") {
                          router.push("/how-it-works")
                        }
                      }}
                    >
                      {product.badge === "Yakında" ? "Yakında Geliyor" : "Daha Fazla Bilgi"}
                      {product.badge !== "Yakında" && <ArrowRight className="ml-2 h-4 w-4" />}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Visual Elements Section */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-muted/50 to-muted rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Platform Görünümleri
            </h3>
            <p className="text-xl text-muted-foreground">
              Kullanıcı dostu arayüzlerle güçlü özellikler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Ana Rapor Ekranı 
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-6 shadow-lg"
            >
              <h4 className="font-bold text-card-foreground mb-4">Ana Rapor Ekranı</h4>
              <div className="space-y-3">
                <div className="bg-blue-50 dark:bg-blue-950/50 rounded-lg p-3">
                  <div className="h-3 bg-blue-200 dark:bg-blue-800 rounded w-20 mb-2"></div>
                  <div className="h-6 bg-blue-400 dark:bg-blue-600 rounded w-16"></div>
                </div>
                <div className="bg-green-50 dark:bg-green-950/50 rounded-lg p-3">
                  <div className="h-3 bg-green-200 dark:bg-green-800 rounded w-24 mb-2"></div>
                  <div className="h-6 bg-green-400 dark:bg-green-600 rounded w-20"></div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-950/50 rounded-lg p-3">
                  <div className="h-3 bg-purple-200 dark:bg-purple-800 rounded w-16 mb-2"></div>
                  <div className="h-6 bg-purple-400 dark:bg-purple-600 rounded w-12"></div>
                </div>
              </div>
            </motion.div> 

            {/* Kampanya Ekranı
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-6 shadow-lg"
            >
              <h4 className="font-bold text-card-foreground mb-4">Kampanya Yönetimi</h4>
              <div className="space-y-3">
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="h-3 bg-muted-foreground/30 rounded w-16"></div>
                    <div className="h-3 bg-green-300 dark:bg-green-700 rounded w-8"></div>
                  </div>
                  <div className="h-2 bg-muted-foreground/20 rounded w-full"></div>
                </div>
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="h-3 bg-muted-foreground/30 rounded w-20"></div>
                    <div className="h-3 bg-blue-300 dark:bg-blue-700 rounded w-10"></div>
                  </div>
                  <div className="h-2 bg-muted-foreground/20 rounded w-3/4"></div>
                </div>
              </div>
            </motion.div>

            {/* Publisher Profili
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-6 shadow-lg"
            >
              <h4 className="font-bold text-card-foreground mb-4">Publisher Profili</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-muted-foreground/30 rounded-full"></div>
                  <div>
                    <div className="h-3 bg-muted-foreground/30 rounded w-16 mb-1"></div>
                    <div className="h-2 bg-muted-foreground/20 rounded w-12"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-orange-50 dark:bg-orange-950/50 rounded p-2">
                    <div className="h-2 bg-orange-200 dark:bg-orange-800 rounded w-8 mb-1"></div>
                    <div className="h-4 bg-orange-400 dark:bg-orange-600 rounded w-6"></div>
                  </div>
                  <div className="bg-red-50 dark:bg-red-950/50 rounded p-2">
                    <div className="h-2 bg-red-200 dark:bg-red-800 rounded w-10 mb-1"></div>
                    <div className="h-4 bg-red-400 dark:bg-red-600 rounded w-8"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>*/}
      </div>
    </section>
  )
} 