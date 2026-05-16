export default function Home() {
  const faqs = [
    {
      q: 'Which analytics tools do you support?',
      a: 'Google Analytics, Mixpanel, and Amplitude. Connect one or all three for a unified feature usage view.'
    },
    {
      q: 'How are maintenance costs calculated?',
      a: 'We analyze code complexity metrics (cyclomatic complexity, lines of code, dependency count) to estimate the ongoing engineering cost of each feature.'
    },
    {
      q: 'What happens after I get a kill recommendation?',
      a: 'You receive a full user impact report showing how many users touched the feature, their segments, and a suggested deprecation timeline to minimize churn.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For Product Managers at Early-Stage Startups
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Maintaining Features<br />
          <span className="text-[#58a6ff]">Nobody Actually Uses</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your analytics stack, surface low-value features, calculate their real maintenance cost, and get data-backed kill/keep recommendations — in minutes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Killing Bloat — $39/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. No contracts.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '📊', title: 'Usage Analytics', body: 'Pull real event data from GA, Mixpanel, or Amplitude to see which features are ghost towns.' },
            { icon: '💸', title: 'Cost Estimation', body: 'Quantify the engineering drag of each feature using code complexity signals.' },
            { icon: '🎯', title: 'Kill/Keep Score', body: 'Get a prioritized list of features to cut, with projected user impact and deprecation risk.' }
          ].map((card) => (
            <div key={card.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{card.icon}</div>
              <h3 className="font-semibold text-white mb-1">{card.title}</h3>
              <p className="text-sm text-[#8b949e]">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$39</p>
          <p className="text-[#6e7681] text-sm mb-6">/month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            {[
              'Connect up to 3 analytics sources',
              'Unlimited feature analysis',
              'Maintenance cost estimator',
              'Kill/keep recommendation reports',
              'User impact projections',
              'CSV & Slack export',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Feature Kill Analyzer. Built for lean product teams.
      </footer>
    </main>
  )
}
