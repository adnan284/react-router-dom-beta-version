const ValueCard = ({ icon, title, description }) => (
  <div
    style={{
      padding: '32px',
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid var(--border)',
      borderRadius: '20px',
      transition: 'all 0.3s ease',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.background = 'rgba(99,102,241,0.04)'
      e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)'
      e.currentTarget.style.transform = 'translateY(-3px)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
      e.currentTarget.style.borderColor = 'var(--border)'
      e.currentTarget.style.transform = 'translateY(0)'
    }}
  >
    <div style={{ fontSize: '28px', marginBottom: '16px' }}>{icon}</div>
    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
      {title}
    </h3>
    <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.7', fontFamily: 'var(--font-body)' }}>
      {description}
    </p>
  </div>
)

const About = () => {
  return (
    <div style={{ background: 'var(--surface-0)', paddingTop: '100px', paddingBottom: '80px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div
          className="animate-fade-in-up"
          style={{ opacity: 0, animationFillMode: 'forwards', textAlign: 'center', marginBottom: '80px' }}
        >
          <span style={{
            display: 'inline-block',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--indigo-light)',
            fontFamily: 'var(--font-display)',
            marginBottom: '20px',
            padding: '4px 14px',
            background: 'rgba(99,102,241,0.08)',
            borderRadius: '100px',
            border: '1px solid rgba(99,102,241,0.15)',
          }}>
            Our Story
          </span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 6vw, 64px)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.04em',
            marginBottom: '24px',
            lineHeight: 1.05,
          }}>
            We're building the{' '}
            <span className="gradient-text">future of work</span>
          </h1>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '18px',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: 1.7,
            fontFamily: 'var(--font-body)',
            fontWeight: 300,
          }}>
            FlowSync started with a simple idea: work management should empower teams, not slow them down. Today, we're a team of 85+ people across 35 countries, serving 10,000+ organizations worldwide.
          </p>
        </div>

        {/* Stats */}
        <div
          className="animate-fade-in-up"
          style={{
            opacity: 0,
            animationDelay: '100ms',
            animationFillMode: 'forwards',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'var(--border)',
            borderRadius: '24px',
            overflow: 'hidden',
            marginBottom: '80px',
          }}
          id="stats-grid"
        >
          {[
            { value: '$25M', label: 'Series A Funding', sub: 'Raised in 2025' },
            { value: '10K+', label: 'Customers', sub: 'Across all industries' },
            { value: '35+', label: 'Countries', sub: 'Global footprint' },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                padding: '48px 32px',
                textAlign: 'center',
                background: 'var(--surface-1)',
                transition: 'background 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.04)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--surface-1)'}
            >
              <div className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, lineHeight: 1, marginBottom: '8px' }}>
                {s.value}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {s.label}
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '13px', fontFamily: 'var(--font-body)' }}>
                {s.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div
          className="animate-fade-in-up"
          style={{
            opacity: 0,
            animationDelay: '200ms',
            animationFillMode: 'forwards',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'center',
            marginBottom: '80px',
          }}
          id="mission-grid"
        >
          <div>
            <span style={{ color: 'var(--indigo-light)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'var(--font-display)' }}>
              Our Mission
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              margin: '12px 0 20px',
              lineHeight: 1.1,
            }}>
              Empower every team to do their best work
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7, fontFamily: 'var(--font-body)', fontWeight: 300, marginBottom: '16px' }}>
              We believe that great teams deserve great tools. FlowSync was built by operators who were frustrated with fragmented workflows, endless context-switching, and tools that created more work instead of less.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.7, fontFamily: 'var(--font-body)', fontWeight: 300 }}>
              Our platform unifies project management, automation, and analytics into one cohesive experience — so your team can focus on what matters.
            </p>
          </div>

          <div
            style={{
              borderRadius: '24px',
              padding: '40px',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.05) 100%)',
              border: '1px solid rgba(99,102,241,0.15)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', background: 'radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
            {[
              { year: '2021', event: 'Founded in San Francisco' },
              { year: '2022', event: 'Launched beta with 500 teams' },
              { year: '2023', event: 'Series A · $25M raised' },
              { year: '2024', event: 'Expanded to 35 countries' },
              { year: '2025', event: 'AI Assistant launched' },
              { year: '2026', event: '10,000+ customers served' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: i < 5 ? '20px' : 0 }}>
                <div style={{ position: 'relative' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', fontWeight: 700, color: 'var(--indigo-light)', whiteSpace: 'nowrap', display: 'block', paddingTop: '2px' }}>
                    {item.year}
                  </span>
                  {i < 5 && (
                    <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', width: '1px', height: '20px', background: 'rgba(99,102,241,0.2)' }} />
                  )}
                </div>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--indigo)', marginTop: '6px', flexShrink: 0, boxShadow: '0 0 8px rgba(99,102,241,0.5)' }} />
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', fontFamily: 'var(--font-body)', lineHeight: 1.5 }}>
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="animate-fade-in-up" style={{ opacity: 0, animationDelay: '300ms', animationFillMode: 'forwards' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
              What we stand for
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }} id="values-grid">
            <ValueCard icon="🎯" title="Customer Obsession" description="Every feature we ship starts with a customer problem. We listen deeply and iterate relentlessly." />
            <ValueCard icon="🔭" title="Long-term Thinking" description="We optimize for decades, not quarters. Building durable products means making patient decisions." />
            <ValueCard icon="🌱" title="Radical Transparency" description="We share our roadmap, our metrics, and our mistakes openly. Trust is built through honesty." />
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          #stats-grid { grid-template-columns: 1fr !important; }
          #mission-grid { grid-template-columns: 1fr !important; }
          #values-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          #values-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

export default About
