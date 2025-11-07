import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCard } from "@/components/blog/blog-card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

// This would be replaced with actual API call to Payload
async function getBlogPosts() {
  // For now, return mock data - replace with actual Payload API call
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'}/api/getBlogs?status=published&sort=-publishedDate`, {
      next: { revalidate: 300 } // Revalidate every 5 minutes
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch posts')
    }
    
    const data = await response.json()
    return data.docs || []
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return []
  }
}

async function BlogContent() {
  const posts = await getBlogPosts()

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Blog & Insights
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Dijital pazarlama, affiliate marketing ve influencer iş birlikleri hakkında en güncel bilgiler ve stratejiler.
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-8">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
          <Input
            placeholder="Blog yazılarında ara..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Featured/Latest Post */}
      {posts.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="default">Featured</Badge>
            <h2 className="text-2xl font-semibold">Latest Post</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 border border-border rounded-lg bg-card/50">
            <BlogCard post={posts[0]} />
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">{posts[0].title}</h3>
              <p className="text-muted-foreground mb-6 text-lg">
                {posts[0].excerpt}
              </p>
              <div className="flex flex-wrap gap-2">
                {posts[0].tags?.slice(0, 5).map((tag: string, index: number) => (
                  <Badge key={index} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Posts Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-6">All Posts</h2>
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((post: any) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">
              Henüz blog yazısı bulunmuyor.
            </p>
            <p className="text-sm text-muted-foreground">
              Yakında dijital pazarlama ve iş birliği stratejileri hakkında değerli içerikler paylaşacağız.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default async function BlogPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <Suspense fallback={
          <div className="container mx-auto px-4 py-12">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-muted rounded w-1/2 mx-auto mb-12"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-card rounded-lg border border-border p-6">
                    <div className="h-48 bg-muted rounded mb-4"></div>
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        }>
          <BlogContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
} 