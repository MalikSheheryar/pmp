'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface DomainResult {
  domain: string
  correct: number
  total: number
  percentage: number
}

interface ResultSummaryProps {
  domainResults: DomainResult[]
}

export default function ResultSummary({ domainResults }: ResultSummaryProps) {
  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-primary mb-6">
        Performance by Domain
      </h2>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={domainResults}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="domain" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="percentage" fill="#2563eb" name="Score (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {domainResults.map((result) => (
          <div
            key={result.domain}
            className="border border-slate-200 rounded-lg p-4"
          >
            <div className="font-semibold text-slate-700 mb-2">
              {result.domain}
            </div>
            <div className="text-2xl font-bold text-primary mb-1">
              {result.percentage.toFixed(1)}%
            </div>
            <div className="text-sm text-slate-600">
              {result.correct} of {result.total} correct
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
