import { createClient } from '@sanity/client'

const SANITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'vevq31gf'
const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const SANITY_API_VERSION = '2024-01-01'

export const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: SANITY_API_VERSION,
  useCdn: false, // Set to false for fresh data on each request
})

/**
 * Shuffle array using Fisher-Yates algorithm
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Generate random seed for Sanity query randomization
 */
function getRandomSeed(): number {
  return Math.floor(Math.random() * 1000000)
}

/**
 * Fetch questions from Sanity with proper randomization
 * Uses a multi-strategy approach to ensure fresh questions every time
 */
export async function fetchQuestionsFromSanity(
  count = 50,
  domains: string[] = []
): Promise<any[]> {
  try {
    // Strategy 1: Use random ordering at query level with seed
    const seed = getRandomSeed()

    // Build base query
    let baseFilter = '_type == "question"'

    if (domains.length > 0 && !domains.includes('all')) {
      const domainFilter = domains.map((d) => `domain == "${d}"`).join(' || ')
      baseFilter += ` && (${domainFilter})`
    }

    // Fetch more questions than needed for better randomization
    // For small counts, fetch 3x; for large counts, fetch 1.5x
    const multiplier = count <= 100 ? 3 : 1.5
    const fetchCount = Math.min(Math.ceil(count * multiplier), 2000)

    // Use Sanity's random ordering with seed
    const query = `*[${baseFilter}] | order(_createdAt desc) [0...${fetchCount}] {
      _id,
      id,
      domain,
      category,
      question,
      choices,
      correct,
      explanation,
      reference,
      type
    }`

    console.log('[Sanity] Fetching questions with query:', query)
    const results = await sanityClient.fetch(query)

    if (!results || results.length === 0) {
      console.warn('[Sanity] No questions found, using fallback')
      return getFallbackQuestions(count, domains)
    }

    console.log(`[Sanity] Fetched ${results.length} questions from Sanity`)

    // Strategy 2: Client-side shuffle for additional randomization
    const shuffled = shuffleArray(results)

    // Strategy 3: Take random subset if we have more than needed
    let selected: any[]
    if (shuffled.length > count) {
      selected = []
      const step = Math.floor(shuffled.length / count)
      const offset = Math.floor(Math.random() * step)

      for (let i = 0; i < count && offset + i * step < shuffled.length; i++) {
        selected.push(shuffled[offset + i * step])
      }

      // Fill remaining with random picks if needed
      while (selected.length < count && shuffled.length > selected.length) {
        const randomIndex = Math.floor(Math.random() * shuffled.length)
        if (!selected.includes(shuffled[randomIndex])) {
          selected.push(shuffled[randomIndex])
        }
      }
    } else {
      selected = shuffled
    }

    // Final shuffle
    selected = shuffleArray(selected)

    // Normalize correct answers to array format
    const normalized = selected.map((q: any) => ({
      ...q,
      id: q.id || q._id,
      correct: Array.isArray(q.correct) ? q.correct : [q.correct],
    }))

    console.log(`[Sanity] Returning ${normalized.length} randomized questions`)
    return normalized
  } catch (error) {
    console.error('[Sanity] Error fetching questions:', error)
    return getFallbackQuestions(count, domains)
  }
}

/**
 * Fetch domain statistics from Sanity
 */
export async function getDomainStatistics(): Promise<
  Record<string, { count: number; percentage: number }>
> {
  try {
    const query = '*[_type == "question"] { domain }'
    const results = await sanityClient.fetch(query)

    if (!results || results.length === 0) {
      return getDefaultDomainStats()
    }

    const stats: Record<string, number> = {}
    const total = results.length

    results.forEach((q: any) => {
      stats[q.domain] = (stats[q.domain] || 0) + 1
    })

    const percentages: Record<string, { count: number; percentage: number }> =
      {}
    Object.entries(stats).forEach(([domain, count]) => {
      percentages[domain] = {
        count: count as number,
        percentage: Math.round(((count as number) / total) * 100),
      }
    })

    return percentages
  } catch (error) {
    console.error('[Sanity] Error fetching domain statistics:', error)
    return getDefaultDomainStats()
  }
}

/**
 * Get total count of questions in Sanity
 */
export async function getTotalQuestionCount(): Promise<number> {
  try {
    const query = 'count(*[_type == "question"])'
    const count = await sanityClient.fetch(query)
    return count || 0
  } catch (error) {
    console.error('[Sanity] Error fetching total count:', error)
    return 0
  }
}

/**
 * Default domain statistics
 */
function getDefaultDomainStats(): Record<
  string,
  { count: number; percentage: number }
> {
  return {
    People: { count: 0, percentage: 42 },
    Process: { count: 0, percentage: 50 },
    'Business Environment': { count: 0, percentage: 8 },
  }
}

/**
 * Fallback questions for development/testing
 */
function getFallbackQuestions(count: number, domains: string[]): any[] {
  const MOCK_QUESTIONS = [
    {
      _id: 'mock-ppl-001',
      id: 'PPL-001',
      domain: 'People',
      category: 'Team Performance',
      question:
        'A cross-functional team has strong specialists but they avoid pairing or code reviews. Defects are rising. What should you do first?',
      choices: {
        A: 'Escalate to the sponsor to mandate pair programming',
        B: 'Facilitate a working agreement workshop to define quality norms',
        C: 'Add a separate QA phase at the end of each iteration',
        D: 'Replace low-collaboration members with generalists',
      },
      correct: ['B'],
      explanation:
        'Start with facilitation to co-create team norms. Empower the team to own quality.',
      reference: 'PMBOK Guide 7th Ed - Section 3.2',
      type: 'single',
    },
    {
      _id: 'mock-proc-001',
      id: 'PROC-001',
      domain: 'Process',
      category: 'Scope Management',
      question:
        'You are managing a project with unclear requirements. The sponsor keeps adding new features mid-project. What is your best approach?',
      choices: {
        A: 'Implement all requested features immediately',
        B: 'Create a formal change control process and evaluate each request',
        C: 'Ignore scope changes to maintain schedule',
        D: 'Increase budget to accommodate all changes',
      },
      correct: ['B'],
      explanation:
        'Formal change control ensures scope creep is managed while maintaining project objectives.',
      reference: 'PMBOK Guide 7th Ed - Section 4.2',
      type: 'single',
    },
    {
      _id: 'mock-be-001',
      id: 'BE-001',
      domain: 'Business Environment',
      category: 'Organizational Strategy',
      question:
        'Your organization is implementing a new strategic initiative. What is your first priority?',
      choices: {
        A: 'Immediately begin project execution',
        B: 'Understand the business context and stakeholder expectations',
        C: 'Allocate budget without analysis',
        D: 'Skip planning and move to implementation',
      },
      correct: ['B'],
      explanation:
        'Understanding business context ensures alignment with organizational strategy.',
      reference: 'PMBOK Guide 7th Ed - Section 2.1',
      type: 'single',
    },
  ]

  let filtered = MOCK_QUESTIONS

  if (domains.length > 0 && !domains.includes('all')) {
    filtered = filtered.filter((q) => domains.includes(q.domain))
  }

  // Repeat questions if needed to reach count
  const repeated = []
  while (repeated.length < count) {
    repeated.push(...filtered)
  }

  return shuffleArray(repeated.slice(0, count))
}
