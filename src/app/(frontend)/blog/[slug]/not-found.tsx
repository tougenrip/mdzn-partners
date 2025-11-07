import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { FileQuestion, ArrowLeft } from "lucide-react"

export default function BlogNotFound() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-24 text-center">
          <div className="max-w-lg mx-auto">
            <FileQuestion size={80} className="mx-auto mb-6 text-muted-foreground" />
            
            <h1 className="text-4xl font-bold mb-4">
              Blog Post Not Found
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8">
              The blog post you're looking for doesn't exist or has been moved.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/blog">
                  <ArrowLeft size={16} className="mr-2" />
                  Back to Blog
                </Link>
              </Button>
              
              <Button variant="outline" asChild>
                <Link href="/">
                  Go to Homepage
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
} 