import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions about our platform or need assistance? We're here to help. Get in touch with our team and we'll respond as soon as possible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <ContactForm />
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-muted-foreground">Email</h4>
                    <p>info@mdzn.partners</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-muted-foreground">Support</h4>
                    <p>support@mdzn.partners</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-muted-foreground">Sales</h4>
                    <p>sales@mdzn.partners</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4">Office Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM (GMT+3)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span>10:00 AM - 4:00 PM (GMT+3)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4">Looking for a Demo?</h3>
                <p className="text-muted-foreground mb-4">
                  If you're interested in seeing our platform in action, we'd love to show you a personalized demo.
                </p>
                <a 
                  href="/request-demo" 
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2"
                >
                  Request Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
} 