"use client"

import { motion } from "framer-motion"
import { Shield } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-primary">Privacy Policy</h1>
          </div>

          <div className="card space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">1. Information We Collect</h2>
              <p className="text-slate-700 leading-relaxed mb-3">
                PMP® Practice collects minimal information to provide and improve our services:
              </p>
              <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
                <li>Quiz progress and performance data stored locally in your browser</li>
                <li>Usage statistics to improve platform functionality</li>
                <li>Contact information when you reach out to us</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">2. How We Use Your Information</h2>
              <p className="text-slate-700 leading-relaxed mb-3">We use the information we collect to:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
                <li>Save your quiz progress and preferences</li>
                <li>Provide personalized study recommendations</li>
                <li>Improve platform features and user experience</li>
                <li>Respond to your inquiries and support requests</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">3. Local Storage</h2>
              <p className="text-slate-700 leading-relaxed">
                Your quiz progress and preferences are stored locally in your browser using localStorage. This data
                remains on your device and is not transmitted to our servers. You can clear this data at any time
                through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">4. Data Security</h2>
              <p className="text-slate-700 leading-relaxed">
                We implement appropriate security measures to protect your information. However, no method of
                transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">5. Third-Party Services</h2>
              <p className="text-slate-700 leading-relaxed">
                We do not sell, trade, or transfer your information to third parties. We may use third-party services
                for analytics and platform functionality, which are governed by their respective privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">6. Your Rights</h2>
              <p className="text-slate-700 leading-relaxed mb-3">You have the right to:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
                <li>Access your stored data</li>
                <li>Delete your data at any time</li>
                <li>Opt out of data collection</li>
                <li>Request information about data usage</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">7. Changes to This Policy</h2>
              <p className="text-slate-700 leading-relaxed">
                We may update this privacy policy from time to time. We will notify you of any changes by posting the
                new policy on this page with an updated revision date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-3">8. Contact Us</h2>
              <p className="text-slate-700 leading-relaxed">
                If you have questions about this privacy policy, please contact us at{" "}
                <a href="mailto:privacy@pmpractice.com" className="text-secondary font-semibold hover:underline">
                  privacy@pmpractice.com
                </a>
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
