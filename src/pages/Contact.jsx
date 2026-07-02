import { useState } from 'react'

const InputField = ({ label, type = 'text', placeholder, rows }) => {
  const [focused, setFocused] = useState(false)

  const baseStyle = {
    width: '100%',
    background: focused ? 'rgba(99,102,241,0.05)' : 'rgba(255,255,255,0.02)',
    border: `1px solid ${focused ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: '12px',
    padding: rows ? '14px 16px' : '13px 16px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.2s ease',
    resize: rows ? 'vertical' : undefined,
    boxSizing: 'border-box',
    boxShadow: focused ? '0 0 0 3px rgba(99,102,241,0.1)' : 'none',
  }

  return (
    <div style={{ marginBottom: '20px' }}>
      <label style={{
        display: 'block',
        fontSize: '13px',
        fontWeight: 500,
        color: 'var(--text-secondary)',
        marginBottom: '8px',
        fontFamily: 'var(--font-body)',
        letterSpacing: '0.01em',
      }}>
        {label}
      </label>
      {rows ? (
        <textarea
          rows={rows}
          placeholder={placeholder}
          style={baseStyle}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          style={baseStyle}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </div>
  )
}

const ContactInfo = ({ icon, label, value }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
    <div style={{
      width: '44px', height: '44px', borderRadius: '12px', flexShrink: 0,
      background: 'rgba(99,102,241,0.1)',
      border: '1px solid rgba(99,102,241,0.2)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '18px',
    }}>
      {icon}
    </div>
    <div>
      <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)', fontWeight: 500, marginBottom: '4px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        {label}
      </div>
      <div style={{ fontSize: '15px', color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontWeight: 500 }}>
        {value}
      </div>
    </div>
  </div>
)

const Contact = () => {
  const [sent, setSent] = useState(false)

  const handleSubmit = () => {
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div style={{ background: 'var(--surface-0)', minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div className="animate-fade-in-up" style={{ opacity: 0, animationFillMode: 'forwards', textAlign: 'center', marginBottom: '72px' }}>
          <span style={{
            display: 'inline-block', marginBottom: '20px',
            fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--indigo-light)',
            fontFamily: 'var(--font-display)',
            padding: '4px 14px', background: 'rgba(99,102,241,0.08)',
            borderRadius: '100px', border: '1px solid rgba(99,102,241,0.15)',
          }}>
            Get in touch
          </span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 6vw, 60px)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.04em',
            marginBottom: '16px',
            lineHeight: 1.05,
          }}>
            Let's start a{' '}
            <span className="gradient-text">conversation</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', fontFamily: 'var(--font-body)', fontWeight: 300, maxWidth: '500px', margin: '0 auto' }}>
            Tell us about your project. Our team responds within 24 hours.
          </p>
        </div>

        {/* Content Grid */}
        <div
          style={{ display: 'grid', gridTemplateColumns: '5fr 4fr', gap: '48px', alignItems: 'start' }}
          id="contact-grid"
        >
          {/* Form */}
          <div
            className="animate-fade-in-up"
            style={{
              opacity: 0, animationFillMode: 'forwards', animationDelay: '100ms',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border)',
              borderRadius: '24px',
              padding: '40px',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '32px' }}>
              Send us a message
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }} id="name-grid">
              <InputField label="First Name" placeholder="John" />
              <InputField label="Last Name" placeholder="Smith" />
            </div>
            <InputField label="Email Address" type="email" placeholder="john@company.com" />
            <InputField label="Company" placeholder="Acme Inc. (optional)" />
            <InputField label="Message" placeholder="Tell us about your project, timeline, and goals..." rows={5} />

            {sent ? (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '16px 20px', borderRadius: '14px',
                background: 'rgba(34,197,94,0.08)',
                border: '1px solid rgba(34,197,94,0.2)',
              }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="9" stroke="#4ade80" strokeWidth="1.5"/>
                  <path d="M6.5 10L8.5 12L13.5 7" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{ color: '#4ade80', fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 500 }}>
                  Message sent! We'll be in touch soon.
                </span>
              </div>
            ) : (
              <button
                onClick={handleSubmit}
                style={{
                  width: '100%',
                  padding: '15px 24px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 8px 24px rgba(99,102,241,0.3)',
                  transition: 'all 0.25s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(99,102,241,0.45)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(99,102,241,0.3)'
                }}
              >
                Send Message
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8L14 2L8 14L7 9L2 8Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
          </div>

          {/* Contact Info */}
          <div
            className="animate-fade-in-up"
            style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: '200ms' }}
          >
            <div style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border)',
              borderRadius: '24px',
              padding: '36px',
              marginBottom: '24px',
            }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '28px' }}>
                Contact information
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <ContactInfo icon="📧" label="Email" value="hello@flowsync.io" />
                <ContactInfo icon="📞" label="Phone" value="+1 (415) 555-0142" />
                <ContactInfo icon="📍" label="Office" value="340 Pine St, San Francisco, CA" />
                <ContactInfo icon="⏰" label="Response time" value="Within 24 hours" />
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.05) 100%)',
              border: '1px solid rgba(99,102,241,0.15)',
              borderRadius: '24px',
              padding: '32px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '120px', height: '120px', background: 'radial-gradient(ellipse, rgba(99,102,241,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>💬</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                Prefer live chat?
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: 1.6, fontFamily: 'var(--font-body)', marginBottom: '20px' }}>
                Our support team is available Mon–Fri, 9am–6pm PT for instant assistance.
              </p>
              <button style={{
                padding: '10px 20px',
                borderRadius: '10px',
                background: 'rgba(99,102,241,0.12)',
                border: '1px solid rgba(99,102,241,0.2)',
                color: 'var(--indigo-light)',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.2)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.12)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)' }}
              >
                Open Live Chat →
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          #name-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

export default Contact
