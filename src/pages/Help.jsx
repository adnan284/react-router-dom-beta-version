import { useState } from 'react'

const categories = [
  { icon: '🚀', label: 'Getting Started', count: 12 },
  { icon: '⚙️', label: 'Account & Settings', count: 8 },
  { icon: '🔗', label: 'Integrations', count: 15 },
  { icon: '💳', label: 'Billing', count: 6 },
  { icon: '🛡️', label: 'Security', count: 9 },
  { icon: '🤖', label: 'AI Features', count: 7 },
]

const faqs = [
  { q: 'How do I invite team members to my workspace?', a: 'Go to Settings → Team → Invite Members. Enter email addresses separated by commas and assign roles. Invitees receive an email with a secure link to join your workspace.' },
  { q: 'Can I import data from other project management tools?', a: 'Yes! FlowSync supports one-click import from Asana, Trello, Jira, Monday.com, and CSV files. Navigate to Settings → Import and follow the guided wizard.' },
  { q: 'What integrations are available?', a: 'We support 200+ integrations including Slack, GitHub, Salesforce, HubSpot, Zapier, Google Workspace, Microsoft 365, and many more. Check our Integrations directory for the full list.' },
  { q: 'Is my data encrypted and secure?', a: 'FlowSync is SOC 2 Type II certified. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We conduct regular penetration testing and security audits.' },
  { q: 'How does the AI Assistant work?', a: 'The AI Assistant uses advanced language models to analyze your workspace, draft task descriptions, summarize project updates, identify blockers, and surface actionable recommendations based on your team\'s activity.' },
  { q: 'What are the differences between plans?', a: 'Free includes up to 5 members and 3 projects. Pro ($12/user/mo) unlocks unlimited projects, automations, and integrations. Enterprise adds SSO, advanced security, and a dedicated CSM.' },
]

const FAQItem = ({ question, answer, index }) => {
  const [open, setOpen] = useState(false)

  return (
    <div
      style={{
        border: '1px solid',
        borderColor: open ? 'rgba(99,102,241,0.25)' : 'var(--border)',
        borderRadius: '16px',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        background: open ? 'rgba(99,102,241,0.03)' : 'rgba(255,255,255,0.02)',
      }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          padding: '20px 24px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: '15px',
          fontWeight: 600,
          color: open ? 'var(--text-primary)' : 'var(--text-secondary)',
          transition: 'color 0.2s ease',
          flex: 1,
        }}>
          {question}
        </span>
        <div style={{
          width: '28px', height: '28px', borderRadius: '8px', flexShrink: 0,
          background: open ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.04)',
          border: '1px solid',
          borderColor: open ? 'rgba(99,102,241,0.25)' : 'rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s ease',
        }}>
          <svg
            width="12" height="12" viewBox="0 0 12 12" fill="none"
            style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease', color: open ? 'var(--indigo-light)' : 'var(--text-muted)' }}
          >
            <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>

      <div style={{
        maxHeight: open ? '200px' : '0',
        overflow: 'hidden',
        transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        <p style={{
          padding: '0 24px 20px',
          color: 'var(--text-muted)',
          fontSize: '14px',
          lineHeight: '1.75',
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
        }}>
          {answer}
        </p>
      </div>
    </div>
  )
}

const Help = () => {
  const [searchValue, setSearchValue] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <div style={{ background: 'var(--surface-0)', minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>

      {/* Hero + Search */}
      <section style={{ padding: '60px 24px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '700px', height: '400px', background: 'radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
          <div className="animate-fade-in-up" style={{ opacity: 0, animationFillMode: 'forwards' }}>
            <span style={{
              display: 'inline-block', marginBottom: '20px',
              fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em',
              textTransform: 'uppercase', color: 'var(--indigo-light)',
              fontFamily: 'var(--font-display)',
              padding: '4px 14px', background: 'rgba(99,102,241,0.08)',
              borderRadius: '100px', border: '1px solid rgba(99,102,241,0.15)',
            }}>
              Help Center
            </span>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 6vw, 64px)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.04em',
              lineHeight: 1.05,
              marginBottom: '16px',
            }}>
              How can we{' '}
              <span className="gradient-text">help you?</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', fontFamily: 'var(--font-body)', fontWeight: 300, marginBottom: '40px' }}>
              Search our documentation or browse by category below.
            </p>
          </div>

          {/* Search */}
          <div
            className="animate-fade-in-up"
            style={{
              opacity: 0, animationDelay: '100ms', animationFillMode: 'forwards',
              position: 'relative',
            }}
          >
            <div style={{
              position: 'absolute',
              left: '18px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: searchFocused ? 'var(--indigo-light)' : 'var(--text-muted)',
              transition: 'color 0.2s ease',
              pointerEvents: 'none',
              zIndex: 1,
            }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M13 13L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <input
              type="text"
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search documentation, guides, FAQs..."
              style={{
                width: '100%',
                padding: '18px 18px 18px 52px',
                borderRadius: '16px',
                background: searchFocused ? 'rgba(99,102,241,0.05)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${searchFocused ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.08)'}`,
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-body)',
                fontSize: '16px',
                outline: 'none',
                transition: 'all 0.25s ease',
                boxShadow: searchFocused ? '0 0 0 4px rgba(99,102,241,0.08)' : 'none',
                boxSizing: 'border-box',
              }}
            />
            {searchValue && (
              <button
                onClick={() => setSearchValue('')}
                style={{
                  position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.08)', border: 'none', cursor: 'pointer',
                  color: 'var(--text-muted)', borderRadius: '6px', padding: '4px 6px', fontSize: '12px',
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>

        {/* Categories */}
        <div
          className="animate-fade-in-up"
          style={{ opacity: 0, animationDelay: '150ms', animationFillMode: 'forwards', marginBottom: '80px' }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '24px', letterSpacing: '-0.02em' }}>
            Browse by category
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }} id="cat-grid">
            {categories.map((cat, i) => (
              <div
                key={i}
                style={{
                  display: 'flex', alignItems: 'center', gap: '16px',
                  padding: '20px 24px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border)',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(99,102,241,0.05)'
                  e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <span style={{ fontSize: '24px' }}>{cat.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '2px' }}>
                    {cat.label}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
                    {cat.count} articles
                  </div>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>
                  <path d="M3 7H11M11 7L8 4M11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="animate-fade-in-up" style={{ opacity: 0, animationDelay: '200ms', animationFillMode: 'forwards', marginBottom: '80px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              Frequently asked questions
            </h2>
            <span style={{ color: 'var(--indigo-light)', fontSize: '13px', fontFamily: 'var(--font-body)', cursor: 'pointer' }}>
              View all →
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} index={i} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="animate-fade-in-up"
          style={{
            opacity: 0, animationDelay: '250ms', animationFillMode: 'forwards',
            textAlign: 'center',
            padding: '56px 40px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.05) 100%)',
            border: '1px solid rgba(99,102,241,0.15)',
          }}
        >
          <div style={{ fontSize: '36px', marginBottom: '16px' }}>🎯</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
            Didn't find what you need?
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', fontFamily: 'var(--font-body)', marginBottom: '28px', maxWidth: '400px', margin: '0 auto 28px' }}>
            Our support team is standing by. We typically respond within a few hours.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              padding: '12px 28px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: 'white', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600,
              boxShadow: '0 8px 24px rgba(99,102,241,0.3)',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(99,102,241,0.45)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(99,102,241,0.3)' }}
            >
              Contact Support
            </button>
            <button style={{
              padding: '12px 28px', borderRadius: '12px',
              background: 'transparent',
              color: 'var(--text-secondary)', border: '1px solid var(--border)', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600,
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'var(--text-primary)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}
            >
              Join Community
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { #cat-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 460px) { #cat-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  )
}

export default Help
