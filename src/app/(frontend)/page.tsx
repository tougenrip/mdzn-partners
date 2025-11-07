import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PartnerShowcase } from "@/components/partner-showcase"
import { CoreValueSection } from "@/components/core-value-section"
import { ProductShowcase } from "@/components/product-showcase"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { StickyImageShowcase } from "@/components/sticky-image-showcase"


const showcaseItems = [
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
      "Gerçek zamanlı gelir takibi ile performansı kolayca izleme",
      "Kampanya-Ürün-Yayıncı detaylarında raporlama imkanı",
      "Geleneksel ajans akışları ve operasyonlarına bağımlı kalmadan verimli iş birliği yapma fırsatı"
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
      "Geleneksel ajanslara ve komisyonlarına bağımlı kalmadan direkt Influencerlar ile iş birliği yapma fırsatı",
      "Kampanya-Ürün-Yayıncı detaylarında raporlama imkanı",
      "Dinamik içerik entegrasyonlarıyla doğru zamanda, doğru mecra üzerinden görünürlük sağlama",
      "Uygulama içi satışlara kadar tüm funnel sürecinde performansı uçtan uca takip etme",
      "Gelişmiş hedefleme ve segmentasyon ile daha verimli bütçe kullanımı",
      "Partner başarısını gerçek zamanlı ölçerek stratejiye veri temelli destek"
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
      "Gerçek zamanlı gelir takibi ile performansı kolayca izleme",
      "Mobil uygulama üzerinden kolay link yönetimi ve kazanç görüntüleme"
    ]
  }
]

export default function Home() {
  return (
    <div className="min-h-screen ">
      <Header />
      <main>
        <HeroSection />
        <PartnerShowcase />
        <CoreValueSection />
        <StickyImageShowcase items={showcaseItems} />
        <ProductShowcase />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
