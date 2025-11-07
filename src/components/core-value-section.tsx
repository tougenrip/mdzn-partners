"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

// Dashboard Analytics Component
function DashboardAnalytics() {
  return (
    <div className="relative">
      {/* Main Dashboard Window */}
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden mb-4">
        {/* Browser Header */}
        <div className="bg-gray-100 px-4 py-2 flex items-center gap-2 border-b">
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="flex-1 text-center text-sm text-gray-600">admin.mdzn.partners</div>
        </div>
        
        {/* Dashboard Content */}
        <div className="p-6 h-80">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">My Tasks</h3>
              <p className="text-sm text-gray-500">Overview of your activities</p>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500">Today, Nov 16, 2023</div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 mb-1">93%</div>
              <div className="text-xs text-gray-600">Performance</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-lg font-semibold text-gray-700 mb-1">1,263</div>
              <div className="text-xs text-gray-600">Total Tasks</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-lg font-semibold text-green-600 mb-1">$3,547.62</div>
              <div className="text-xs text-gray-600">Revenue</div>
            </div>
          </div>

          {/* Chart Area */}
          <div className="bg-gray-50 rounded-lg p-4 h-32 flex items-end justify-center gap-1">
            <div className="w-8 h-16 bg-blue-200 rounded-t"></div>
            <div className="w-8 h-24 bg-blue-300 rounded-t"></div>
            <div className="w-8 h-12 bg-blue-200 rounded-t"></div>
            <div className="w-8 h-28 bg-blue-400 rounded-t"></div>
            <div className="w-8 h-20 bg-blue-300 rounded-t"></div>
            <div className="w-8 h-16 bg-blue-200 rounded-t"></div>
          </div>
        </div>
      </div>

      {/* Side Panel */}
      <div className="absolute top-20 right-4 bg-white rounded-lg shadow-xl p-4 w-64 h-48">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-800">Snapshot</h4>
          <div className="text-xs text-gray-500">Dec 16, 2023</div>
        </div>
        
        <div className="space-y-3 mb-4">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Revenue</span>
            <span className="text-sm font-semibold">$9,812.19</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Total Cost</span>
            <span className="text-sm font-semibold">1,263</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Profit</span>
            <span className="text-sm font-semibold text-green-600">$3,547.62</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-400 to-blue-500 h-16 rounded-lg"></div>
      </div>

      {/* Bottom Chart */}
      <div className="bg-white rounded-lg shadow-lg p-4 w-80 h-32 mt-4">
        <div className="h-full bg-gradient-to-r from-purple-200 via-blue-200 to-purple-300 rounded-lg flex items-end p-2">
          <div className="w-full h-16 bg-gradient-to-t from-purple-400 to-blue-400 rounded opacity-70"></div>
        </div>
      </div>
    </div>
  )
}

export function CoreValueSection() {
  return (
    <section className="min-h-screen bg-black text-white py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="text-[#EDE937] text-lg font-medium">
              Markalar. Yayıncılar. İnfluencerlar. Ajanslar.
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Güçlü İş Ortaklıklarıyla Sürdürülebilir Büyüme
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-300 leading-relaxed">
              MDZN Connect, tüm dijital iş birliklerinizi tek platformda bir araya getirerek bu süreci 
              otomatikleştirir ve performans odaklı büyümeyi sürdürülebilir hale getirir.
            </p>

            {/* Feature List */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-[#EDE937] rounded-full p-1 mt-1">
                  <Check className="w-4 h-4 text-black" />
                </div>
                <p className="text-gray-200 leading-relaxed">
                  Markalar özelleştirilmiş kampanyalar oluşturabilir, iş ortaklarına özel 
                  anlaşmalar tanımlayabilir ve her partnerin gerçek katkısını net şekilde ölçebilir.
                </p>
              </div>

              <div className="flex items-start gap-4">
                  <div className="bg-[#EDE937] rounded-full p-1 mt-1">
                  <Check className="w-4 h-4 text-black" />
                </div>
                <p className="text-gray-200 leading-relaxed">
                  Yayıncılar ve influencer'lar, yüzlerce markaya ulaşarak içeriklerini kazanca 
                  dönüştürebilir. Tüm gelir detaylarını raporlayabilir.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-gray-100 rounded-full px-8 py-6 text-lg font-semibold"
                onClick={() => window.location.href = '/request-demo'}
              >
                Deneyin
              </Button>
            </div>
          </motion.div>

          {/* Right Content - Dashboard Mockups */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* <DashboardAnalytics /> */}
            <Image src="/mockups/anasayfa-front.png" alt="Dashboard Analytics" width={750} height={750} className="rounded-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
} 