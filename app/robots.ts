import { MetadataRoute } from 'next'

// Replace with your actual domain
const baseUrl = 'https://pmpexamtraining.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/login',
          '/signup',
          '/exam-history/*',
          '/results',
          '/review',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
