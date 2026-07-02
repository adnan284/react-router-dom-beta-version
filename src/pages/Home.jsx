import { useState, useEffect } from 'react'

const FeatureCard = ({ icon, title, description, delay = 0 }) => (
  <div
    className="animate-fade-in-up"
    style={{
      animationDelay: `${delay}ms`,
      opacity: 0,
      animationFillMode: 'forwards',
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid var(--border)',
      borderRadius: '20px',
      padding: '32px',
      transition: 'all 0.3s ease',
      cursor: 'default',
      position: 'relative',
      overflow: 'hidden',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.background = 'rgba(99,102,241,0.05)'
      e.currentTarget.style.borderColor = 'rgba(99,102,241,0.25)'
      e.currentTarget.style.transform = 'translateY(-4px)'
      e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.3)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
      e.currentTarget.style.borderColor = 'var(--border)'
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = 'none'
    }}
  >
    <div
      style={{
        width: '48px',
        height: '48px',
        borderRadius: '14px',
        background: 'rgba(99,102,241,0.12)',
        border: '1px solid rgba(99,102,241,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px',
        fontSize: '22px',
      }}
    >
      {icon}
    </div>
    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
      {title}
    </h3>
    <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.7', fontFamily: 'var(--font-body)' }}>
      {description}
    </p>
  </div>
)

const StatCard = ({ value, label, delay = 0 }) => (
  <div
    className="animate-fade-in-up"
    style={{
      animationDelay: `${delay}ms`,
      opacity: 0,
      animationFillMode: 'forwards',
      textAlign: 'center',
      padding: '32px 24px',
    }}
  >
    <div
      className="gradient-text"
      style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 800, lineHeight: 1, marginBottom: '8px' }}
    >
      {value}
    </div>
    <p style={{ color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'var(--font-body)', fontWeight: 500 }}>
      {label}
    </p>
  </div>
)

const Home = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div style={{ background: 'var(--surface-0)', color: 'var(--text-primary)', overflowX: 'hidden' }}>

      {/* ── HERO ─────────────────────────────────── */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '80px',
        }}
      >
        {/* Background mesh */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute',
            top: '10%',
            left: '60%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(ellipse, rgba(99,102,241,0.18) 0%, transparent 65%)',
            filter: 'blur(40px)',
            animation: 'float 8s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '15%',
            left: '5%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 65%)',
            filter: 'blur(40px)',
            animation: 'float 10s ease-in-out infinite reverse',
          }} />
          <div style={{
            position: 'absolute',
            top: '40%',
            right: '15%',
            width: '250px',
            height: '250px',
            background: 'radial-gradient(ellipse, rgba(34,211,238,0.08) 0%, transparent 65%)',
            filter: 'blur(30px)',
          }} />
          {/* Grid pattern */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}>
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(129,140,248,1)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1, width: '100%' }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
            {/* Badge */}
            <div
              className="animate-fade-in-up"
              style={{
                opacity: 0,
                animationFillMode: 'forwards',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '6px 16px 6px 10px',
                borderRadius: '100px',
                background: 'rgba(99,102,241,0.08)',
                border: '1px solid rgba(99,102,241,0.2)',
                marginBottom: '32px',
                cursor: 'default',
              }}
            >
              <span style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                borderRadius: '100px',
                padding: '2px 10px',
                fontSize: '11px',
                fontWeight: 700,
                color: 'white',
                letterSpacing: '0.05em',
                fontFamily: 'var(--font-display)',
                textTransform: 'uppercase',
              }}>
                New
              </span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-body)' }}>
                Workflow AI Assistant — now in beta
              </span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ color: 'var(--indigo-light)' }}>
                <path d="M3 7H11M11 7L8 4M11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Headline */}
            <h1
              className="animate-fade-in-up"
              style={{
                opacity: 0,
                animationDelay: '80ms',
                animationFillMode: 'forwards',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(44px, 7vw, 80px)',
                fontWeight: 800,
                lineHeight: 1.05,
                color: 'var(--text-primary)',
                marginBottom: '24px',
                letterSpacing: '-0.04em',
              }}
            >
              Manage work.{' '}
              <span className="gradient-text">Scale faster.</span>
            </h1>

            {/* Subheadline */}
            <p
              className="animate-fade-in-up"
              style={{
                opacity: 0,
                animationDelay: '160ms',
                animationFillMode: 'forwards',
                color: 'var(--text-secondary)',
                fontSize: 'clamp(16px, 2vw, 20px)',
                lineHeight: 1.6,
                maxWidth: '560px',
                margin: '0 auto 40px',
                fontFamily: 'var(--font-body)',
                fontWeight: 300,
              }}
            >
              One platform for project management, automation, analytics, and team collaboration. Built for modern teams that move fast.
            </p>

            {/* CTA Buttons */}
            <div
              className="animate-fade-in-up"
              style={{
                opacity: 0,
                animationDelay: '240ms',
                animationFillMode: 'forwards',
                display: 'flex',
                gap: '12px',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <button
                style={{
                  padding: '14px 32px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 8px 32px rgba(99,102,241,0.35)',
                  transition: 'all 0.25s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 16px 48px rgba(99,102,241,0.5)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(99,102,241,0.35)'
                }}
              >
                Start Free Trial
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <button
                style={{
                  padding: '14px 32px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.04)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 600,
                  border: '1px solid rgba(255,255,255,0.1)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backdropFilter: 'blur(12px)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M6.5 5.5L10.5 8L6.5 10.5V5.5Z" fill="currentColor"/>
                </svg>
                Watch Demo
              </button>
            </div>

            {/* Trust badges */}
            <div
              className="animate-fade-in-up"
              style={{
                opacity: 0,
                animationDelay: '320ms',
                animationFillMode: 'forwards',
                marginTop: '52px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '24px',
                flexWrap: 'wrap',
              }}
            >
              {['SOC 2 Certified', 'GDPR Compliant', '99.9% Uptime'].map(badge => (
                <div key={badge} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1L8.854 5.146L13.294 5.618L10 8.707L10.854 13.118L7 10.854L3.146 13.118L4 8.707L0.706 5.618L5.146 5.146L7 1Z" fill="rgba(99,102,241,0.5)" stroke="rgba(99,102,241,0.8)" strokeWidth="0.5"/>
                  </svg>
                  <span style={{ color: 'var(--text-muted)', fontSize: '12px', fontFamily: 'var(--font-body)', fontWeight: 500 }}>
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────── */}
      <section style={{ padding: '0 24px 80px', position: 'relative' }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--border)',
          borderRadius: '24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          overflow: 'hidden',
        }}
        className="stats-grid"
        >
          {[
            { value: '$25M', label: 'Series A Funding' },
            { value: '10K+', label: 'Customers worldwide' },
            { value: '35+', label: 'Countries served' },
            { value: '99.9%', label: 'Uptime SLA' },
          ].map((stat, i) => (
            <div key={i} style={{ borderRight: i < 3 ? '1px solid var(--border)' : 'none' }} className="stat-divider">
              <StatCard {...stat} delay={i * 80} />
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────── */}
      <section style={{ padding: '80px 24px', position: 'relative' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Section label */}
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <span style={{
              display: 'inline-block',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--indigo-light)',
              fontFamily: 'var(--font-display)',
              marginBottom: '16px',
              padding: '4px 14px',
              background: 'rgba(99,102,241,0.08)',
              borderRadius: '100px',
              border: '1px solid rgba(99,102,241,0.15)',
            }}>
              Everything you need
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              marginBottom: '16px',
            }}>
              Built for modern teams
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '480px', margin: '0 auto', fontFamily: 'var(--font-body)', fontWeight: 300 }}>
              Powerful features that adapt to how your team works, not the other way around.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} className="features-grid stagger">
            {[
              { icon: '⚡', title: 'Workflow Automation', description: 'Eliminate repetitive tasks with intelligent automation. Set triggers, conditions, and actions that run while you sleep.' },
              { icon: '📊', title: 'Real-time Analytics', description: 'Track every metric that matters with live dashboards. Get AI-powered insights to drive better decisions faster.' },
              { icon: '🔗', title: 'Seamless Integrations', description: 'Connect with 200+ tools your team already uses. From Slack to Salesforce, everything works together.' },
              { icon: '🛡️', title: 'Enterprise Security', description: 'SOC 2 certified with end-to-end encryption, SSO, and granular access controls for peace of mind.' },
              { icon: '🤝', title: 'Team Collaboration', description: 'Real-time editing, threaded comments, @mentions, and smart notifications keep everyone aligned.' },
              { icon: '🤖', title: 'AI Assistant', description: 'Let AI draft tasks, summarize updates, identify blockers, and surface actionable recommendations.' },
            ].map((f, i) => (
              <FeatureCard key={i} {...f} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────── */}
      <section style={{ padding: '80px 24px 120px' }}>
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            borderRadius: '28px',
            padding: '72px 48px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 50%, rgba(34,211,238,0.05) 100%)',
            border: '1px solid rgba(99,102,241,0.2)',
          }}
        >
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            width: '400px',
            height: '300px',
            background: 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 5vw, 48px)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              marginBottom: '16px',
              letterSpacing: '-0.03em',
            }}>
              Ready to transform your workflow?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', marginBottom: '40px', fontFamily: 'var(--font-body)', fontWeight: 300 }}>
              Join 10,000+ teams that ship faster with FlowSync.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                style={{
                  padding: '14px 36px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(99,102,241,0.55)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(99,102,241,0.4)' }}
              >
                Get Started Free
              </button>
              <button
                style={{
                  padding: '14px 36px',
                  borderRadius: '14px',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 600,
                  border: '1px solid rgba(255,255,255,0.15)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.background = 'transparent' }}
              >
                Talk to Sales
              </button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '20px', fontFamily: 'var(--font-body)' }}>
              No credit card required · 14-day free trial · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .stats-grid { grid-template-columns: 1fr !important; } .stat-divider { border-right: none !important; border-bottom: 1px solid var(--border); } }
        @media (max-width: 900px) { .features-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .features-grid { grid-template-columns: 1fr !important; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
      `}</style>
    </div>
  )
}

export default Home
