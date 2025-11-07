import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { RichTextRenderer } from "@/components/blog/rich-text-renderer"

// This would be replaced with actual API call to Payload
async function getBlogPost(slug: string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3000'}/api/getBlogs?where[slug][equals]=${slug}&limit=1`, {
      next: { revalidate: 300 } // Revalidate every 5 minutes
    })
    
    if (!response.ok) {
      return null
    }
    
    const data = await response.json()
    return data.docs?.[0] || null
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
}



interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)
  
  if (!post) {
    return {
      title: 'Blog Post Not Found',
    }
  }

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    openGraph: {
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
      images: post.seo?.metaImage?.url || post.featuredImage?.url ? [
        {
          url: post.seo?.metaImage?.url || post.featuredImage?.url || '',
          alt: post.seo?.metaImage?.alt || post.featuredImage?.alt || post.title,
        }
      ] : [],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)
  
  if (!post) {
    notFound()
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <article className="container mx-auto px-4 py-12 max-w-4xl">
          {/* Back Button */}
          <div className="mb-8">
            <Button variant="ghost" asChild>
              <Link href="/blog" className="flex items-center gap-2">
                <ArrowLeft size={16} />
                Back to Blog
              </Link>
            </Button>
          </div>

          {/* Article Header */}
          <header className="mb-8">
            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag: string, index: number) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                {post.excerpt}
              </p>
            )}

            {/* Meta Information */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                {/* Author */}
                {post.author && typeof post.author === 'object' && (
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{post.author.email}</span>
                  </div>
                )}
                
                {/* Published Date */}
                {post.publishedDate && (
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{formatDate(post.publishedDate)}</span>
                  </div>
                )}
              </div>

              {/* Share Button */}
              <Button variant="outline" size="sm">
                <Share2 size={16} className="mr-2" />
                Share
              </Button>
            </div>

            <Separator />
          </header>

          {/* Featured Image */}
          {post.featuredImage && typeof post.featuredImage === 'object' && (
            <div className="mb-8">
              <div className="relative h-96 w-full overflow-hidden rounded-lg">
                <Image
                  src={post.featuredImage.url || ''}
                  alt={post.featuredImage.alt || post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}

          {/* Article Content */}
          <div className="mb-12">
            <RichTextRenderer content={post.content} />
          </div>

          {/* Article Footer */}
          <footer>
            <Separator className="mb-8" />
            
            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag: string, index: number) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Back to Blog */}
            <div className="text-center">
              <Button asChild>
                <Link href="/blog">
                  View All Blog Posts
                </Link>
              </Button>
            </div>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  )
} 