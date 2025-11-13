// File: app/blog/[slug]/page.tsx
import { Metadata } from 'next'
import BlogPostClient from './BlogPostClient'
import { getBlogPostBySlug, getRecentBlogPosts } from '@/lib/sanity-blog'
import { notFound } from 'next/navigation'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.',
    }
  }

  const metaTitle = post.seo?.metaTitle || post.title
  const metaDescription =
    post.seo?.metaDescription ||
    post.excerpt ||
    'Read this article on PMP exam preparation'
  const ogImage = post.seo?.ogImage || post.coverImage

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: post.seo?.keywords || [],
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: ogImage
        ? [
            {
              url: ogImage.url || '',
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: ogImage ? [ogImage.url || ''] : [],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params

  const [post, recentPosts] = await Promise.all([
    getBlogPostBySlug(slug),
    getRecentBlogPosts(3),
  ])

  if (!post) {
    notFound()
  }

  return <BlogPostClient post={post} recentPosts={recentPosts} />
}
