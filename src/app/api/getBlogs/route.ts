import { NextRequest, NextResponse } from 'next/server'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import config from '@/payload.config'

export async function GET(request: NextRequest) {
  try {
    const payload = await getPayloadHMR({ config })
    const { searchParams } = new URL(request.url)
    
    // Extract query parameters
    const status = searchParams.get('status') || 'published'
    const limit = parseInt(searchParams.get('limit') || '10')
    const page = parseInt(searchParams.get('page') || '1')
    const sort = searchParams.get('sort') || '-publishedDate'
    const slug = searchParams.get('where[slug][equals]')
    
    // Build the query
    let where: any = {}
    
    if (status) {
      where.status = { equals: status }
    }
    
    if (slug) {
      where.slug = { equals: slug }
    }
    
    // Fetch blog posts from Payload
    const result = await payload.find({
      collection: 'blog' as any, // Type assertion until Payload types are regenerated
      where,
      limit,
      page,
      sort: [sort],
      depth: 2, // Include related data (author, featured image)
    })
    
    return NextResponse.json(result)
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
      { status: 500 }
    )
  }
} 