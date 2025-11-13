'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import {
  BookOpen,
  Clock,
  Calendar,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Search,
} from 'lucide-react'
import {
  getAllBlogPosts,
  getFeaturedBlogPosts,
  urlFor,
  BlogPost,
} from '@/lib/sanity-blog'

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const [allPosts, featured] = await Promise.all([
        getAllBlogPosts(),
        getFeaturedBlogPosts(),
      ])
      setPosts(allPosts)
      setFeaturedPosts(featured)
      setLoading(false)
    }
    fetchData()
  }, [])

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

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

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading blog posts...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6 font-semibold text-sm">
              <BookOpen className="w-4 h-4" />
              PMP Insights & Resources
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">
              PMP Exam Blog
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Expert tips, study strategies, and insights to help you ace your
              PMP certification exam
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="w-6 h-6 text-amber-500" />
              <h2 className="text-3xl font-bold text-primary">
                Featured Posts
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href={`/blog/${post.slug.current}`}>
                    <div className="group cursor-pointer">
                      <div className="relative rounded-xl overflow-hidden mb-4 bg-slate-200">
                        {post.coverImage ? (
                          <div
                            className="relative w-full"
                            style={{ paddingBottom: '66.67%' }}
                          >
                            <Image
                              src={urlFor(post.coverImage).width(800).url()}
                              alt={post.title}
                              fill
                              className="object-contain group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ) : (
                          <div
                            className="w-full bg-gradient-to-br from-blue-500 to-indigo-600"
                            style={{ paddingBottom: '66.67%' }}
                          />
                        )}
                        {post.category && (
                          <span
                            className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                              post.category
                            )}`}
                          >
                            {post.category.replace('-', ' ')}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-slate-600 text-sm mb-3 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.readTime} min read
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(post.publishedAt)}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-8">
            All Posts ({filteredPosts.length})
          </h2>
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">
                No posts found. Try adjusting your search.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200"
                >
                  <Link href={`/blog/${post.slug.current}`}>
                    <div className="group cursor-pointer">
                      <div className="relative overflow-hidden bg-slate-200">
                        {post.coverImage ? (
                          <div
                            className="relative w-full"
                            style={{ paddingBottom: '66.67%' }}
                          >
                            <Image
                              src={urlFor(post.coverImage).width(800).url()}
                              alt={post.title}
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
                        {post.category && (
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${getCategoryColor(
                              post.category
                            )}`}
                          >
                            {post.category.replace('-', ' ')}
                          </span>
                        )}
                        <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-sm text-slate-500">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {post.readTime} min
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-secondary font-medium group-hover:gap-2 transition-all">
                            Read More
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-12 shadow-xl border border-slate-200"
          >
            <TrendingUp className="w-16 h-16 text-secondary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Ready to Start Practicing?
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              Put your knowledge to the test with our comprehensive quiz
              platform
            </p>
            <Link
              href="/short-quiz"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Start Practicing
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
