"use client"

import { motion } from "framer-motion"
import { FileText } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-primary">Terms of Service</h1>
          </div>

          <div className="card space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">1. Acceptance of Terms</h2>
              <p className="text-slate-700 leading-relaxed">
                By accessing and using PMP® Practice, you accept and agree to be bound by the terms and provisions of
                this agreement. If you do not agree to these terms, please do not use this platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">2. Use License</h2>
              <p className="text-slate-700 leading-relaxed mb-3">
                Permission is granted to temporarily access the materials on PMP® Practice for personal, non-commercial
                study purposes only. This is the grant of a license, not a transfer of title, and under this license you
                may not:
              </p>
              <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Remove any copyright or proprietary notations</li>
                <li>Transfer the materials to another person</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">3. Disclaimer</h2>
              <p className="text-slate-700 leading-relaxed">
                The materials on PMP® Practice are provided on an 'as is' basis. We make no warranties, expressed or
                implied, and hereby disclaim all other warranties including, without limitation, implied warranties or
                conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual
                property.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">4. Limitations</h2>
              <p className="text-slate-700 leading-relaxed">
                In no event shall PMP® Practice or its suppliers be liable for any damages (including, without
                limitation, damages for loss of data or profit, or due to business interruption) arising out of the use
                or inability to use the materials on this platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">5. Trademark Notice</h2>
              <p className="text-slate-700 leading-relaxed">
                PMI, PMP, PMBOK, and the PMI Registered Education Provider logo are registered marks of the Project
                Management Institute, Inc. This platform is not affiliated with or endorsed by PMI.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">6. Modifications</h2>
              <p className="text-slate-700 leading-relaxed">
                We may revise these terms of service at any time without notice. By using this platform, you are
                agreeing to be bound by the current version of these terms of service.
              </p>
            </section>

            <div className="bg-slate-100 rounded-lg p-4 mt-8">
              <p className="text-sm text-slate-600">
                Last updated:{" "}
                {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
