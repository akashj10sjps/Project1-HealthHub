import React, { useEffect, useRef } from 'react';
import './LandingPage.css';
import { Activity, Shield, Zap, Users, Globe, Lock, Calendar, FileText, Bell } from 'lucide-react';

interface LandingPageProps {
  onSignIn: () => void;
}

export default function LandingPage({ onSignIn }: LandingPageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Particle Canvas Logic
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initParticles = () => {
      particles = [];
      const numParticles = window.innerWidth < 768 ? 30 : 80;
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.1
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#F0F0FF';
      particles.forEach(p => {
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        
        p.x += p.speedX;
        p.y += p.speedY;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });
      animationFrameId = requestAnimationFrame(drawParticles);
    };

    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });

    resize();
    initParticles();
    drawParticles();

    // Intersection Observer for fade-up animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.landing-fade-up').forEach(el => observer.observe(el));

    // Navbar scroll effect
    const handleScroll = () => {
      const header = document.querySelector('.landing-header');
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="landing-page">
      {/* Navbar */}
      <header className="landing-header">
        <div className="landing-container landing-nav-container">
          <div className="landing-logo">
            <svg viewBox="0 0 100 100">
              <defs>
                <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6C63FF" />
                  <stop offset="100%" stopColor="#00D4FF" />
                </linearGradient>
              </defs>
              <path className="landing-logo-path" d="M20 50 L40 20 L60 80 L80 50" />
            </svg>
            HealthHub
          </div>
          <nav className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it Works</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="landing-nav-actions">
            <button className="landing-btn landing-btn-ghost" onClick={onSignIn}>Sign In</button>
            <button className="landing-btn landing-btn-primary" onClick={onSignIn}>Get Started</button>
          </div>
          <button className="landing-mobile-menu-btn">☰</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-mesh-bg"></div>
        <canvas ref={canvasRef} className="landing-particle-canvas"></canvas>
        
        <div className="landing-container">
          <div className="landing-eyebrow landing-fade-up">
            <span className="landing-dot"></span>
            HealthHub 2.0 is now live
          </div>
          
          <h1 className="landing-hero-title">
            <span className="word">Healthcare</span> <span className="word">Management,</span><br/>
            <span className="word">Reimagined.</span>
          </h1>
          
          <p className="landing-hero-subtitle landing-fade-up landing-delay-1">
            The ultra-premium, multi-clinic platform designed for modern medical professionals. 
            Streamline operations, enhance patient care, and scale your practice with confidence.
          </p>
          
          <div className="landing-hero-ctas landing-fade-up landing-delay-2">
            <button className="landing-btn landing-btn-primary" onClick={onSignIn}>Start Free Trial</button>
            <button className="landing-btn landing-btn-ghost">Book a Demo</button>
          </div>
          
          <div className="landing-social-proof landing-fade-up landing-delay-3">
            <div className="landing-avatars">
              <img src="https://picsum.photos/seed/doc1/100/100" alt="Doctor" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/doc2/100/100" alt="Doctor" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/doc3/100/100" alt="Doctor" referrerPolicy="no-referrer" />
            </div>
            <span>Trusted by 10,000+ healthcare professionals</span>
          </div>

          <div className="landing-dashboard-mockup landing-fade-up landing-delay-3">
            <div className="landing-mockup-header">
              <div className="landing-mockup-dot" style={{background: '#FF5F56'}}></div>
              <div className="landing-mockup-dot" style={{background: '#FFBD2E'}}></div>
              <div className="landing-mockup-dot" style={{background: '#27C93F'}}></div>
            </div>
            <div className="landing-mockup-body" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', height: 'calc(100% - 40px)' }}>
              {/* Sidebar */}
              <div className="landing-mockup-sidebar" style={{ width: '220px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: 'rgba(108, 99, 255, 0.1)', borderRadius: '8px', color: '#6C63FF' }}>
                  <Activity size={18} /> <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Dashboard</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', color: '#8A8AA8' }}>
                  <Users size={18} /> <span style={{ fontSize: '0.9rem' }}>Patients</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', color: '#8A8AA8' }}>
                  <Calendar size={18} /> <span style={{ fontSize: '0.9rem' }}>Appointments</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', color: '#8A8AA8' }}>
                  <FileText size={18} /> <span style={{ fontSize: '0.9rem' }}>Records</span>
                </div>
              </div>
              
              {/* Main Content */}
              <div className="landing-mockup-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0, color: '#F0F0FF' }}>Good Morning, Dr. Smith</h3>
                    <p style={{ fontSize: '0.85rem', color: '#8A8AA8', margin: '0.25rem 0 0 0' }}>You have 6 appointments today.</p>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Bell size={16} color="#8A8AA8" />
                    </div>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%)' }}></div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div className="landing-mockup-box" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ color: '#8A8AA8', fontSize: '0.85rem' }}>Total Patients</div>
                    <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#F0F0FF' }}>1,248</div>
                    <div style={{ color: '#27C93F', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>+12% this month</div>
                  </div>
                  <div className="landing-mockup-box" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ color: '#8A8AA8', fontSize: '0.85rem' }}>Revenue</div>
                    <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#F0F0FF' }}>$42,500</div>
                    <div style={{ color: '#27C93F', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>+8% this month</div>
                  </div>
                  <div className="landing-mockup-box" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ color: '#8A8AA8', fontSize: '0.85rem' }}>Appointments</div>
                    <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#F0F0FF' }}>156</div>
                    <div style={{ color: '#FF6B6B', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>-2% this month</div>
                  </div>
                </div>

                <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--surface-border)', padding: '1.25rem' }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#F0F0FF', marginBottom: '1rem' }}>Today's Schedule</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                      { time: '09:00 AM', name: 'Sarah Johnson', type: 'Checkup', color: '#6C63FF' },
                      { time: '10:30 AM', name: 'Michael Chen', type: 'Consultation', color: '#00D4FF' },
                      { time: '11:45 AM', name: 'Emma Davis', type: 'Follow-up', color: '#27C93F' }
                    ].map((apt, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{ fontSize: '0.8rem', color: '#8A8AA8', width: '60px' }}>{apt.time}</div>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
                          <div>
                            <div style={{ fontSize: '0.9rem', color: '#F0F0FF' }}>{apt.name}</div>
                            <div style={{ fontSize: '0.75rem', color: apt.color }}>{apt.type}</div>
                          </div>
                        </div>
                        <div style={{ padding: '0.25rem 0.75rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem', color: '#8A8AA8' }}>View</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="landing-stats">
        <div className="landing-container landing-stats-grid">
          <div className="landing-stat-item landing-fade-up">
            <div className="landing-stat-number">99.99%</div>
            <div className="landing-stat-label">Uptime SLA</div>
          </div>
          <div className="landing-stat-divider"></div>
          <div className="landing-stat-item landing-fade-up landing-delay-1">
            <div className="landing-stat-number">50M+</div>
            <div className="landing-stat-label">Records Managed</div>
          </div>
          <div className="landing-stat-divider"></div>
          <div className="landing-stat-item landing-fade-up landing-delay-2">
            <div className="landing-stat-number">&lt;100ms</div>
            <div className="landing-stat-label">API Latency</div>
          </div>
          <div className="landing-stat-divider"></div>
          <div className="landing-stat-item landing-fade-up landing-delay-3">
            <div className="landing-stat-number">24/7</div>
            <div className="landing-stat-label">Expert Support</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="landing-how-it-works">
        <div className="landing-container">
          <h2 className="landing-section-title landing-fade-up">Seamless Integration</h2>
          <p className="landing-section-subtitle landing-fade-up">Get your clinic up and running in minutes, not months.</p>
          
          <div className="landing-steps-container">
            <div className="landing-step-line"></div>
            <div className="landing-step-card landing-fade-up">
              <div className="landing-step-number">1</div>
              <h3>Create Workspace</h3>
              <p>Set up your clinic profile and configure your custom domain.</p>
            </div>
            <div className="landing-step-card landing-fade-up landing-delay-1">
              <div className="landing-step-number">2</div>
              <h3>Invite Team</h3>
              <p>Add doctors, nurses, and staff with granular role-based access.</p>
            </div>
            <div className="landing-step-card landing-fade-up landing-delay-2">
              <div className="landing-step-number">3</div>
              <h3>Start Treating</h3>
              <p>Begin managing appointments, records, and telehealth sessions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="landing-pricing">
        <div className="landing-container">
          <h2 className="landing-section-title landing-fade-up">Transparent Pricing</h2>
          <p className="landing-section-subtitle landing-fade-up">Simple, predictable pricing that scales with your practice.</p>
          
          <div className="landing-pricing-grid">
            <div className="landing-glass-card landing-pricing-card landing-fade-up">
              <div className="landing-price-tier">Starter</div>
              <div className="landing-price-amount">$49<span>/mo</span></div>
              <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Perfect for solo practitioners.</p>
              <ul className="landing-pricing-features">
                <li><Zap /> Up to 500 patients</li>
                <li><Zap /> Basic scheduling</li>
                <li><Zap /> Email support</li>
              </ul>
              <button className="landing-btn landing-btn-ghost" onClick={onSignIn}>Get Started</button>
            </div>
            
            <div className="landing-glass-card landing-pricing-card popular landing-fade-up landing-delay-1">
              <div className="landing-popular-badge">Most Popular</div>
              <div className="landing-price-tier">Professional</div>
              <div className="landing-price-amount">$149<span>/mo</span></div>
              <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>For growing clinics and teams.</p>
              <ul className="landing-pricing-features">
                <li><Zap /> Unlimited patients</li>
                <li><Zap /> Telehealth integration</li>
                <li><Zap /> Advanced analytics</li>
                <li><Zap /> Priority 24/7 support</li>
              </ul>
              <button className="landing-btn landing-btn-primary" onClick={onSignIn}>Start Free Trial</button>
            </div>
            
            <div className="landing-glass-card landing-pricing-card landing-fade-up landing-delay-2">
              <div className="landing-price-tier">Enterprise</div>
              <div className="landing-price-amount">Custom</div>
              <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>For hospital networks.</p>
              <ul className="landing-pricing-features">
                <li><Zap /> Custom integrations</li>
                <li><Zap /> Dedicated success manager</li>
                <li><Zap /> SLA guarantees</li>
              </ul>
              <button className="landing-btn landing-btn-ghost">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="landing-cta">
        <div className="landing-container">
          <div className="landing-cta-banner landing-fade-up">
            <div className="landing-cta-content">
              <h2>Ready to transform your practice?</h2>
              <p>Join thousands of healthcare professionals already using HealthHub.</p>
              <form className="landing-cta-form" onSubmit={(e) => { e.preventDefault(); onSignIn(); }}>
                <input type="email" placeholder="Enter your work email" required />
                <button type="submit" className="landing-btn landing-btn-primary">Get Early Access</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-container">
          <div className="landing-footer-grid">
            <div className="landing-footer-brand">
              <div className="landing-logo">
                <svg viewBox="0 0 100 100">
                  <path d="M20 50 L40 20 L60 80 L80 50" fill="none" stroke="#6C63FF" strokeWidth="4" />
                </svg>
                HealthHub
              </div>
              <p>Building the future of digital healthcare infrastructure. Secure, scalable, and beautifully designed.</p>
              <div className="landing-social-icons">
                <a href="#" aria-label="Twitter">
                  <svg viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" aria-label="GitHub">
                  <svg viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>
            <div className="landing-footer-col">
              <h4>Product</h4>
              <ul>
                <li><a href="#">Features</a></li>
                <li><a href="#">Integrations</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Changelog</a></li>
              </ul>
            </div>
            <div className="landing-footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div className="landing-footer-col">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">HIPAA Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="landing-footer-bottom">
            <p>&copy; 2026 HealthHub Inc. All rights reserved.</p>
            <p>Built with ❤️ on Netlify</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
