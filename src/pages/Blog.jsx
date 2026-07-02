import { Link, useParams } from 'react-router-dom'
import { blogsData } from '../data/blogsData'

const CategoryBadge = ({ category }) => {
  const colors = {
    React: { bg: 'rgba(99,102,241,0.12)', border: 'rgba(99,102,241,0.25)', color: '#818cf8' },
    Architecture: { bg: 'rgba(139,92,246,0.12)', border: 'rgba(139,92,246,0.25)', color: '#a78bfa' },
    Vite: { bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.2)', color: '#22d3ee' },
    CSS: { bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)', color: '#fbbf24' },
    Security: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.2)', color: '#f87171' },
    Deployment: { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.2)', color: '#4ade80' },
  }
  const c = colors[category] || colors.React
  return (
    <span style={{
      padding: '3px 10px',
      borderRadius: '100px',
      background: c.bg,
      border: `1px solid ${c.border}`,
      color: c.color,
      fontSize: '11px',
      fontWeight: 600,
      letterSpacing: '0.04em',
      fontFamily: 'var(--font-display)',
      textTransform: 'uppercase',
    }}>
      {category}
    </span>
  )
}

export default function Blog() {
  const { slug } = useParams()
  const blog = blogsData.find(item => item.slug === slug)

  // ── NOT FOUND ──
  if (slug && !blog) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--surface-0)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        gap: '24px',
      }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '20px',
          background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px',
        }}>📭</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 800, color: 'var(--text-primary)' }}>
          Article not found
        </h1>
        <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
          That blog post doesn't exist or may have been removed.
        </p>
        <Link to="/blog" style={{
          padding: '10px 24px', borderRadius: '12px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          color: 'white', textDecoration: 'none',
          fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600,
        }}>
          ← Back to Blog
        </Link>
      </div>
    )
  }

  // ── DETAIL ──
  if (slug && blog) {
    return (
      <div style={{ background: 'var(--surface-0)', minHeight: '100vh', paddingTop: '100px', paddingBottom: '80px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>

          <Link to="/blog" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            color: 'var(--indigo-light)', textDecoration: 'none',
            fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 500,
            marginBottom: '40px', transition: 'gap 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.gap = '12px'}
          onMouseLeave={e => e.currentTarget.style.gap = '8px'}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13 8H3M3 8L7 4M3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Blog
          </Link>

          <div className="animate-fade-in-up" style={{ opacity: 0, animationFillMode: 'forwards' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
              <CategoryBadge category={blog.category} />
              <span style={{ color: 'var(--text-muted)', fontSize: '13px', fontFamily: 'var(--font-body)' }}>
                {blog.date}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '13px', fontFamily: 'var(--font-body)' }}>
                · {blog.readTime}
              </span>
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 5vw, 48px)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '20px',
            }}>
              {blog.title}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 700, color: 'white',
              }}>
                {blog.author.charAt(0)}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {blog.author}
                </div>
              </div>
            </div>

            <div style={{
              borderRadius: '20px',
              overflow: 'hidden',
              marginBottom: '48px',
              border: '1px solid var(--border)',
            }}>
              <img
                src={`${blog.image}?w=800&auto=format`}
                alt={blog.title}
                style={{ width: '100%', height: '360px', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <div style={{
              background: 'rgba(99,102,241,0.05)',
              border: '1px solid rgba(99,102,241,0.15)',
              borderRadius: '16px',
              padding: '24px 28px',
              marginBottom: '40px',
              borderLeft: '3px solid var(--indigo)',
            }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '17px', lineHeight: 1.7, fontFamily: 'var(--font-body)', fontStyle: 'italic', fontWeight: 300 }}>
                {blog.excerpt}
              </p>
            </div>

            <div style={{
              color: 'var(--text-secondary)',
              fontSize: '17px',
              lineHeight: 1.85,
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
            }}>
              {blog.content.trim().split('\n\n').map((para, i) => (
                <p key={i} style={{ marginBottom: '24px' }}>{para.trim()}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── LIST ──
  return (
    <div style={{ background: 'var(--surface-0)', minHeight: '100vh', paddingTop: '100px' }}>

      {/* Hero */}
      <section style={{ padding: '60px 24px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '300px', background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
          <span style={{
            display: 'inline-block', marginBottom: '20px',
            fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--indigo-light)',
            fontFamily: 'var(--font-display)',
            padding: '4px 14px', background: 'rgba(99,102,241,0.08)',
            borderRadius: '100px', border: '1px solid rgba(99,102,241,0.15)',
          }}>
            FlowSync Blog
          </span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 7vw, 72px)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            marginBottom: '20px',
          }}>
            Insights &{' '}
            <span className="gradient-text">Resources</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', lineHeight: 1.6, fontFamily: 'var(--font-body)', fontWeight: 300 }}>
            Engineering insights, product updates, and industry best practices from the FlowSync team.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px 100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} id="blog-grid" className="stagger">
          {blogsData.map((blog, i) => (
            <article
              key={blog.id}
              className="animate-fade-in-up"
              style={{
                opacity: 0,
                animationDelay: `${(i % 6) * 80}ms`,
                animationFillMode: 'forwards',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(99,102,241,0.25)'
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.3)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ position: 'relative', overflow: 'hidden', height: '200px', flexShrink: 0 }}>
                <img
                  src={`${blog.image}?w=600&auto=format`}
                  alt={blog.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, rgba(6,7,15,0.5) 100%)' }} />
              </div>

              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ marginBottom: '12px' }}>
                  <CategoryBadge category={blog.category} />
                </div>
                <h2 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  lineHeight: 1.3,
                  marginBottom: '10px',
                  letterSpacing: '-0.01em',
                }}>
                  {blog.title}
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: 1.6, fontFamily: 'var(--font-body)', flex: 1 }}>
                  {blog.excerpt}
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      width: '26px', height: '26px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '11px', fontWeight: 700, color: 'white', fontFamily: 'var(--font-display)',
                    }}>
                      {blog.author.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
                        {blog.author.split(' ')[0]}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
                        {blog.readTime}
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/blog/${blog.slug}`}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      color: 'var(--indigo-light)',
                      textDecoration: 'none',
                      fontSize: '13px',
                      fontWeight: 600,
                      fontFamily: 'var(--font-body)',
                      transition: 'gap 0.2s ease',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      background: 'rgba(99,102,241,0.08)',
                      border: '1px solid rgba(99,102,241,0.15)',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(99,102,241,0.15)'
                      e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(99,102,241,0.08)'
                      e.currentTarget.style.borderColor = 'rgba(99,102,241,0.15)'
                    }}
                  >
                    Read
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6H10M10 6L7 3M10 6L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { #blog-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { #blog-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  )
}
