import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyImageShowcase } from "@/components/sticky-image-showcase"

export const metadata: Metadata = {
  title: "Sticky Image Showcase Demo | MDZN Partners",
  description: "Demo of the new sticky image showcase component with creative animations.",
}

export default function DemoStickyPage() {
  const demoItems = [
    {
      id: "Ajans",
      title: "Ajans Çözümleri",
      description: "MDZN Connect; marka kampanyalarını, içerik üretici brieflerini ve influencer performans takibini tek platformda birleştirerek ajansların operasyonlarını daha verimli hale getirir.",
      image: "/mockups/ajans-front.png",
      alt: "Ajans Dashboard",
      features: [
        "Tüm influencer performanslarının tek panelde analizi",
        "Yüzlerce markaya tek panelden ulaşarak doğrudan iş birliği fırsatları yaratma",
        "Tıklama, satış ve dönüşüm oranlarına göre içerik stratejisi geliştirme imkânı",
        "Şeffaf ve güvenilir ödeme sistemi",
        "Komisyona ek özel ödül ve bonus kazanımları ile ekstra gelir modellerinden faydalanın",
        "Gerçek zamanlı gelir takibi ile performansı kolayca izleme"
      ]
    },
    {
      id: "Marka",
      title: "Marka Çözümleri",
      description: "Markalar için özel olarak tasarlanmış influencer marketing platformu ile kampanya yönetimi, performans takibi ve ROI optimizasyonu.",
      image: "/mockups/marka-front.png",
      alt: "Marka Dashboard",
      features: [
        "Komisyon yapılarını özelleştirme ve performansa göre ödül modeli",
        "Sadece büyük pazaryerlerine bağımlı kalmadan satışları arttırma kabiliyeti",
        "Marka sadakati ve uzun vadeli kazanım",
        "Ekstra komisyon ve stopaj maliyetlerinden kaçınma",
        "Maçkolik, Mynet, Onedio gibi yüksek trafikli platformlarda düşük maliyetli reklam imkânı",
        "Geleneksel ajanslara ve komisyonlarına bağımlı kalmadan direkt Influencerlar ile iş birliği yapma fırsatı"
      ]
    },
    {
      id: "Yayıncı",
      title: "Yayıncı Çözümleri",
      description: "İçerik üreticileri için özel olarak tasarlanmış platform ile gelir optimizasyonu ve marka iş birlikleri.",
      image: "/mockups/inf_publisher-front.png",
      alt: "Yayıncı Dashboard",
      features: [
        "Yüzlerce markaya tek panelden ulaşarak doğrudan iş birliği fırsatları yaratma",
        "Özgün içeriklerle kazanç elde etme ve kendi kitlesine uygun ürünleri paylaşma esnekliği",
        "Tıklama, satış ve dönüşüm oranlarına göre içerik stratejisi geliştirme imkânı",
        "Şeffaf ve güvenilir ödeme sistemi",
        "Komisyona ek özel ödül ve bonus kazanımları ile ekstra gelir modellerinden faydalanın",
        "Gerçek zamanlı gelir takibi ile performansı kolayca izleme"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen bg-black text-white flex items-center justify-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8">
              <span className="text-[#f15922]">Sticky</span>
              <span className="block text-white">Showcase</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed">
              Scroll down to see the creative sticky image showcase in action. Images fade and swap while text scrolls.
            </p>
          </div>
        </section>

        {/* Sticky Image Showcase */}
        <StickyImageShowcase items={demoItems} />
      </main>
      
      <Footer />
    </div>
  )
} 