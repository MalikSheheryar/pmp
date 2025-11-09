import { createClient } from '@sanity/client'

const SANITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id'
const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const SANITY_API_VERSION = '2024-01-01'

export const sanityClient = createClient({
 projectId: 'vevq31gf',
  dataset: 'production',
  apiVersion: SANITY_API_VERSION,
  useCdn: true,
})

// Mock data fallback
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

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export async function fetchQuestionsFromSanity(
  count = 50,
  domains: string[] = []
): Promise<any[]> {
  try {
    const fetchCount = Math.min(count * 2, 500) // Fetch up to 500 for better randomization

    let query = '*[_type == "question"'

    if (domains.length > 0 && !domains.includes('all')) {
      query += ` && domain in [${domains.map((d) => `"${d}"`).join(', ')}]`
    }

    query += `][0...${fetchCount}] { _id, id, domain, category, question, choices, correct, explanation, reference, type }`

    const results = await sanityClient.fetch(query)

    if (!results || results.length === 0) {
      console.warn('No questions found in Sanity, using mock data')
      return shuffleArray(getMockQuestions(count, domains)).slice(0, count)
    }

    const shuffled = shuffleArray(results)
    const selected = shuffled.slice(0, count)

    return selected.map((q: any) => ({
      ...q,
      correct: Array.isArray(q.correct) ? q.correct : [q.correct],
    }))
  } catch (error) {
    console.error('Error fetching questions from Sanity:', error)
    return shuffleArray(getMockQuestions(count, domains)).slice(0, count)
  }
}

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
    console.error('Error fetching domain statistics:', error)
    return getDefaultDomainStats()
  }
}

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

function getMockQuestions(count: number, domains: string[]): any[] {
  let filtered = MOCK_QUESTIONS

  if (domains.length > 0 && !domains.includes('all')) {
    filtered = filtered.filter((q) => domains.includes(q.domain))
  }

  return filtered.slice(0, count).map((q) => ({
    ...q,
    correct: Array.isArray(q.correct) ? q.correct : [q.correct],
  }))
}
