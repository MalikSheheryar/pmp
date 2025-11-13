// File: app/blog/[slug]/BlogPostClient.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import {
  Clock,
  Calendar,
  User,
  ArrowLeft,
  Share2,
  BookOpen,
  TrendingUp,
  CheckCircle,
} from 'lucide-react'
import { urlFor, BlogPost } from '@/lib/sanity-blog'

interface Props {
  post: BlogPost
  recentPosts: BlogPost[]
}

export default function BlogPostClient({ post, recentPosts }: Props) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getCategoryColor = (category?: string) => {
    if (!category) return 'bg-slate-100 text-slate-700'

    const colors: Record<string, string> = {
      'exam-tips': 'bg-blue-100 text-blue-700',
      'study-strategies': 'bg-green-100 text-green-700',
      'project-management': 'bg-purple-100 text-purple-700',
      'success-stories': 'bg-amber-100 text-amber-700',
      'career-advice': 'bg-pink-100 text-pink-700',
      'pmbok-guide': 'bg-indigo-100 text-indigo-700',
    }
    return colors[category] || 'bg-slate-100 text-slate-700'
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        })
      } catch (err) {
        console.log('Share failed:', err)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const portableTextComponents = {
    types: {
      image: ({ value }: any) => (
        <div className="my-8 rounded-xl overflow-hidden bg-slate-100">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <Image
              src={urlFor(value).width(1200).url()}
              alt={value.alt || 'Blog image'}
              fill
              className="object-contain"
            />
          </div>
          {value.caption && (
            <p className="text-sm text-slate-500 text-center mt-2 italic px-4 pb-4">
              {value.caption}
            </p>
          )}
        </div>
      ),
    },
    block: {
      h2: ({ children }: any) => (
        <h2 className="text-3xl font-bold text-primary mt-12 mb-4">
          {children}
        </h2>
      ),
      h3: ({ children }: any) => (
        <h3 className="text-2xl font-bold text-primary mt-10 mb-3">
          {children}
        </h3>
      ),
      h4: ({ children }: any) => (
        <h4 className="text-xl font-bold text-primary mt-8 mb-2">{children}</h4>
      ),
      normal: ({ children }: any) => (
        <p className="text-slate-700 leading-relaxed mb-6 text-lg">
          {children}
        </p>
      ),
      blockquote: ({ children }: any) => (
        <blockquote className="border-l-4 border-secondary pl-6 py-2 my-8 italic text-slate-600 bg-slate-50 rounded-r-lg">
          {children}
        </blockquote>
      ),
    },
    marks: {
      strong: ({ children }: any) => (
        <strong className="font-bold text-primary">{children}</strong>
      ),
      em: ({ children }: any) => <em className="italic">{children}</em>,
      code: ({ children }: any) => (
        <code className="bg-slate-100 text-secondary px-2 py-1 rounded text-sm font-mono">
          {children}
        </code>
      ),
      link: ({ value, children }: any) => (
        <a
          href={value.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-blue-700 underline font-medium"
        >
          {children}
        </a>
      ),
    },
    list: {
      bullet: ({ children }: any) => (
        <ul className="list-disc list-inside mb-6 space-y-2 text-slate-700 text-lg">
          {children}
        </ul>
      ),
      number: ({ children }: any) => (
        <ol className="list-decimal list-inside mb-6 space-y-2 text-slate-700 text-lg">
          {children}
        </ol>
      ),
    },
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-secondary hover:text-blue-700 font-medium mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      {post.coverImage && (
        <div className="relative w-full bg-slate-200">
          <div className="max-w-4xl mx-auto">
            <div
              className="relative w-full"
              style={{ paddingBottom: '56.25%' }}
            >
              <Image
                src={urlFor(post.coverImage).width(1920).url()}
                alt={post.title}
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Article Content */}
      <article className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Meta Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              {post.category && (
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${getCategoryColor(
                    post.category
                  )}`}
                >
                  {post.category.replace('-', ' ')}
                </span>
              )}
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{formatDate(post.publishedAt)}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{post.readTime} min read</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <User className="w-4 h-4" />
                <span className="text-sm">{post.author}</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Share Button */}
            <div className="flex gap-4 mb-12 pb-8 border-b border-slate-200">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-medium transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Share Article
              </button>
            </div>
          </motion.div>

          {/* Article Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            <PortableText
              value={post.body}
              components={portableTextComponents}
            />
          </motion.div>

          {/* CTA Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-8"
          >
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 rounded-full p-3">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Ready to Put This Into Practice?
                </h3>
                <p className="text-slate-700 mb-6">
                  Test your knowledge with our comprehensive PMP practice
                  quizzes and exam simulations.
                </p>
                <div className="flex gap-4 flex-wrap">
                  <Link
                    href="/short-quiz"
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    <BookOpen className="w-5 h-5" />
                    Start Quiz
                  </Link>
                  <Link
                    href="/simulation"
                    className="btn-secondary inline-flex items-center gap-2"
                  >
                    <TrendingUp className="w-5 h-5" />
                    Full Simulation
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </article>

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <section className="py-16 px-4 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-8">
              More Articles You Might Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentPosts
                .filter((p) => p._id !== post._id)
                .slice(0, 3)
                .map((recentPost, index) => (
                  <motion.div
                    key={recentPost._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200"
                  >
                    <Link href={`/blog/${recentPost.slug.current}`}>
                      <div className="group cursor-pointer">
                        <div className="relative overflow-hidden bg-slate-200">
                          {recentPost.coverImage ? (
                            <div
                              className="relative w-full"
                              style={{ paddingBottom: '66.67%' }}
                            >
                              <Image
                                src={urlFor(recentPost.coverImage)
                                  .width(600)
                                  .url()}
                                alt={recentPost.title}
                                fill
                                className="object-contain group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          ) : (
                            <div
                              className="w-full bg-gradient-to-br from-slate-200 to-slate-300"
                              style={{ paddingBottom: '66.67%' }}
                            />
                          )}
                        </div>
                        <div className="p-6">
                          <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-secondary transition-colors line-clamp-2">
                            {recentPost.title}
                          </h3>
                          <p className="text-slate-600 text-sm line-clamp-2">
                            {recentPost.excerpt}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
