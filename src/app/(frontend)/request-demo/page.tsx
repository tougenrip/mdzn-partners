import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DemoRequestForm } from "@/components/demo-request-form"

export default function RequestDemoPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">
              Request a Demo
            </h1>
            <p className="text-lg text-muted-foreground">
              Ready to transform your digital partnerships? Get a personalized demo of our platform and discover how we can help you manage and optimize your affiliate, influencer, and media partnerships.
            </p>
          </div>
          <DemoRequestForm />
        </div>
      </main>
      <Footer />
    </div>
  )
} 