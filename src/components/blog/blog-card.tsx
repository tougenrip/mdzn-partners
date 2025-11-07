import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Calendar, User } from "lucide-react"
// We'll use a local type until Payload types are regenerated
interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt?: string
  content: any
  featuredImage?: {
    url?: string
    alt?: string
  }
  status: 'draft' | 'published' | 'archived'
  publishedDate?: string
  author?: {
    email: string
  }
  tags?: string[]
}

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <article className="group relative bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
      <Link href={`/blog/${post.slug}`}>
        {/* Featured Image */}
        {post.featuredImage && typeof post.featuredImage === 'object' && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={post.featuredImage.url || ''}
              alt={post.featuredImage.alt || post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        
        {/* Content */}
        <div className="p-6">
          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {post.tags.slice(0, 3).map((tag: string, index: number) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Title */}
          <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-muted-foreground mb-4 line-clamp-3">
              {post.excerpt}
            </p>
          )}

          {/* Meta Information */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              {/* Author */}
              {post.author && typeof post.author === 'object' && (
                <div className="flex items-center gap-1">
                  <User size={14} />
                  <span>{post.author.email}</span>
                </div>
              )}
              
              {/* Published Date */}
              {post.publishedDate && (
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{formatDate(post.publishedDate)}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
} 