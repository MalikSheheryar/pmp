// File: lib/sanity-blog.ts
import { sanityClient } from './sanity-client'
import imageUrlBuilder from '@sanity/image-url'

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: any) {
  return builder.image(source)
}

export interface BlogPost {
  _id: string
  title: string
  slug: { current: string }
  author: string
  publishedAt: string
  coverImage: any
  excerpt: string
  category?: string // Made optional
  readTime: number
  body: any[]
  featured: boolean
  seo?: {
    metaTitle?: string
    metaDescription?: string
    keywords?: string[]
    ogImage?: any
  }
}

/**
 * Fetch all blog posts
 */
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const query = `*[_type == "blog"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      author,
      publishedAt,
      coverImage,
      excerpt,
      category,
      readTime,
      featured,
      "seo": seo {
        metaTitle,
        metaDescription,
        keywords
      }
    }`

    const posts = await sanityClient.fetch(query)
    return posts || []
  } catch (error) {
    console.error('[Sanity] Error fetching blog posts:', error)
    return []
  }
}

/**
 * Fetch featured blog posts
 */
export async function getFeaturedBlogPosts(): Promise<BlogPost[]> {
  try {
    const query = `*[_type == "blog" && featured == true] | order(publishedAt desc) [0...3] {
      _id,
      title,
      slug,
      author,
      publishedAt,
      coverImage,
      excerpt,
      category,
      readTime,
      featured
    }`

    const posts = await sanityClient.fetch(query)
    return posts || []
  } catch (error) {
    console.error('[Sanity] Error fetching featured posts:', error)
    return []
  }
}

/**
 * Fetch single blog post by slug
 */
export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  try {
    const query = `*[_type == "blog" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      author,
      publishedAt,
      coverImage,
      excerpt,
      category,
      readTime,
      body,
      featured,
      "seo": seo {
        metaTitle,
        metaDescription,
        keywords,
        ogImage
      }
    }`

    const post = await sanityClient.fetch(query, { slug })
    return post || null
  } catch (error) {
    console.error('[Sanity] Error fetching blog post:', error)
    return null
  }
}

/**
 * Fetch blog posts by category
 */
export async function getBlogPostsByCategory(
  category: string
): Promise<BlogPost[]> {
  try {
    const query = `*[_type == "blog" && category == $category] | order(publishedAt desc) {
      _id,
      title,
      slug,
      author,
      publishedAt,
      coverImage,
      excerpt,
      category,
      readTime,
      featured
    }`

    const posts = await sanityClient.fetch(query, { category })
    return posts || []
  } catch (error) {
    console.error('[Sanity] Error fetching posts by category:', error)
    return []
  }
}

/**
 * Get recent blog posts
 */
export async function getRecentBlogPosts(limit = 3): Promise<BlogPost[]> {
  try {
    const query = `*[_type == "blog"] | order(publishedAt desc) [0...${limit}] {
      _id,
      title,
      slug,
      author,
      publishedAt,
      coverImage,
      excerpt,
      category,
      readTime
    }`

    const posts = await sanityClient.fetch(query)
    return posts || []
  } catch (error) {
    console.error('[Sanity] Error fetching recent posts:', error)
    return []
  }
}
