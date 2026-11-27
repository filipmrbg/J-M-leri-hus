import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Paintbrush,
  CheckCircle2,
  ArrowRight,
  Star,
  Clock,
  Mail,
  ExternalLink,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import CTABanner from '../components/CTABanner';
import SocialBanner from '../components/SocialBanner';
import ProjectsGallery from '../components/ProjectsGallery';
import FAQAccordion from '../components/FAQAccordion';
import CallModal from '../components/CallModal';
import { ServiceIcon } from '../components/ServiceIcons';
import { usePageTitle } from '../hooks/usePageTitle';
import services, { ServiceItem } from '../data/services';
import images from '../data/images';

const container: React.CSSProperties = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: '0 clamp(20px, 5vw, 40px)',
};

const homeFaqItems = [
  {
    question: 'Kostar det något att få en offert från J Måleri Åhus AB?',
    answer: 'Nej, J Måleri Åhus AB erbjuder alltid kostnadsfria hembesök, rådgivning och offerter i Åhus och Kristianstad med omnejd helt utan förbindelser.',
  },
  {
    question: 'Hur fungerar ROT-avdraget vid måleri och tapetsering?',
    answer: 'Som privatperson har du rätt till 30 % ROT-avdrag på arbetskostnaden vid invändigt måleri, fasadmålning och tapetsering i din bostad. Vi sköter all administration direkt med Skatteverket och drar av beloppet på din faktura.',
  },
  {
    question: 'Vilka orter arbetar ni på runt Åhus och Kristianstad?',
    answer: 'J Måleri Åhus AB utgår från Åhus och utför måleriarbeten i Åhus, Kristianstad, Yngsjö, Degeberga, Bromölla samt övriga närliggande orter i nordöstra Skåne.',
  },
  {
    question: 'Lämnar ni garanti på utfört måleriarbete?',
    answer: 'Ja, vi arbetar alltid enligt gällande branschstandard och lämnar garanti på utfört måleriarbete. Garanti på material och färg lämnas av respektive återförsäljare eller färgtillverkare.',
  },
  {
    question: 'Hjälper ni till med både små och stora måleriprojekt?',
    answer: 'Ja, vi åtar oss allt från målning av ett enskilt rum, fönster eller en fondvägg till fullständig fasadmålning, bredspackling och rumsrenovering för både privatpersoner och företag.',
  },
  {
    question: 'Hur går processen till från start till mål?',
    answer: 'Vi börjar med kontakt och ett kostnadsfritt platsbesök där vi går igenom underlag, kulörer och önskemål. Du får sedan en tydlig offert inom 24 timmar med överenskommen tidsplan innan arbetet påbörjas.',
  },
  {
    question: 'Hur lång tid tar ett invändigt måleriprojekt?',
    answer: 'Ett enskilt rum tar vanligtvis 2 till 4 arbetsdagar inklusive spackling, slipning och torktider mellan strykningarna. Vid målning av en hel villa eller lägenhet tar vi fram en tydlig tidsplan tillsammans.',
  },
  {
    question: 'När på året är det bäst att måla fasaden i Åhus och Skåne?',
    answer: 'Den bästa perioden för fasadmålning utomhus i Åhus och Skåne är maj till september när dygnet är torrt och temperaturen ligger över 8 till 10 grader. Hör gärna av dig redan på våren för att boka din plats.',
  },
  {
    question: 'Målar ni även fönster, karmar, dörrar och kök?',
    answer: 'Ja, vi utför fönstermålning, målning av fönsterkarmar, innerdörrar, lister, dörrfoder och kök med slitstark snickerifärg och noggrant underarbete.',
  },
  {
    question: 'Behöver gamla tapeter tas bort innan omtapetsering eller målning?',
    answer: 'Om den gamla tapeten sitter fast ordentligt räcker det ibland att skära bort lösa skarvar och spackla eller sätta armeringsduk. Sitter den löst river vi tapeten och bredspacklar väggen slät för ett hållbart resultat.',
  },
];

const heroSlides = [
  { url: '/hero-slides/slide-1.webp', alt: 'J Måleri Åhus AB, målare i Åhus och Kristianstad' },
  { url: '/hero-slides/slide-2.webp', alt: 'Invändigt måleri och tapetsering i Åhus' },
  { url: '/hero-slides/slide-3.webp', alt: 'Spackling och måleriarbete med hög finish i Kristianstad' },
  { url: '/hero-slides/slide-4.webp', alt: 'Fasadmålning och trävård av villa i Åhus' },
];

export default function Home() {
  usePageTitle(
    'Målare i Åhus & Kristianstad | Invändigt måleri, fasadmålning, tapetsering, spackling & fönstermålning nära dig | J Måleri Åhus AB med högsta kvalitet och 30 % ROT-avdrag',
    'J Måleri Åhus AB är en lokal målerifirma i Åhus med över 15 års erfarenhet. Vi utför invändigt måleri, fasadmålning, tapetsering, spackling och fönstermålning i Åhus och Kristianstad. Begär fri offert!'
  );

  const heroBgRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  // Auto-advance slideshow every 4s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (heroBgRef.current) {
            heroBgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.5}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  return (
    <main style={{ fontFamily: 'var(--font-family)' }}>

      {/* ── SECTION 1: HERO ─────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: 'clamp(100px, 14vh, 140px)',
        paddingBottom: 'clamp(40px, 6vh, 60px)',
        boxSizing: 'border-box',
      }}>
        {/* Hero Background Slideshow (Nelhages-inspired) */}
        <div
          ref={heroBgRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            overflow: 'hidden',
          }}
        >
          {heroSlides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.url}
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: isActive ? 1 : 0,
                  transition: 'opacity 1.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  pointerEvents: 'none',
                }}
              >
                <img
                  src={slide.url}
                  alt={slide.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding={index === 0 ? 'sync' : 'async'}
                  // @ts-expect-error fetchPriority is supported in modern browsers
                  fetchpriority={index === 0 ? 'high' : 'auto'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    transform: isActive ? 'scale(1.04)' : 'scale(1.0)',
                    transition: 'transform 6s ease-out',
                    filter: 'brightness(0.92) contrast(1.04)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Sophisticated gradient overlay for readability & punch */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.76) 0%, rgba(15, 23, 42, 0.48) 55%, rgba(15, 23, 42, 0.22) 100%)',
          zIndex: 1,
        }} />

        <div style={{ ...container, position: 'relative', zIndex: 2, width: '100%', display: 'flex', justifyContent: 'center', margin: 'auto 0' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            maxWidth: '760px',
            margin: '0 auto',
            paddingTop: '0px',
            paddingBottom: '20px',
          }}>
            {/* Prominent Center Brand Logo (Reference Layout) */}
            <ScrollReveal animation="fade-down" delay={0} duration={0.7}>
              <div style={{
                marginBottom: '16px',
                display: 'flex',
                justifyContent: 'center',
              }}>
                <img
                  src={images.logo.url}
                  alt={images.logo.alt}
                  style={{
                    width: 'clamp(130px, 16vw, 175px)',
                    height: 'auto',
                    display: 'block',
                    filter: 'drop-shadow(0 8px 30px rgba(0, 0, 0, 0.95))',
                  }}
                />
              </div>
            </ScrollReveal>

            {/* Top Location Line */}
            <ScrollReveal animation="fade-down" delay={100} duration={0.6}>
              <span style={{
                fontFamily: "'Outfit', sans-serif",
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                fontSize: 'clamp(0.7rem, 1.2vw, 0.82rem)',
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.92)',
                display: 'block',
                marginBottom: '14px',
              }}>
                ÅHUS • KRISTIANSTAD
              </span>
            </ScrollReveal>

            {/* Headline (H1) – Primary category + city */}
            <ScrollReveal animation="fade-up" delay={200} duration={0.8}>
              <h1 style={{
                fontFamily: "'Outfit', sans-serif",
                color: '#ffffff',
                fontSize: 'clamp(1.95rem, 4vw, 3.2rem)',
                fontWeight: 700,
                lineHeight: 1.18,
                letterSpacing: '-0.015em',
                margin: '0 0 14px 0',
                textShadow: '0 3px 20px rgba(0, 0, 0, 0.75), 0 1px 4px rgba(0, 0, 0, 0.9)',
              }}>
                Målare i Åhus &amp; Kristianstad
              </h1>
            </ScrollReveal>

            {/* Subtitle / First 100 words – Self-contained AI-liftable sentences */}
            <ScrollReveal animation="fade-up" delay={300} duration={0.8}>
              <p style={{
                fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
                color: 'rgba(255, 255, 255, 0.92)',
                fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)',
                lineHeight: 1.55,
                maxWidth: '620px',
                margin: '0 auto 28px auto',
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)',
                fontWeight: 400,
              }}>
                J Måleri Åhus AB är en lokal målerifirma i Åhus som utför invändigt måleri, fasadmålning, tapetsering, spackling och fönstermålning i Åhus och Kristianstad med omnejd. Över 15 års erfarenhet, fasta offerter och 30 % ROT-avdrag.
              </p>
            </ScrollReveal>

            {/* Action Buttons */}
            <ScrollReveal animation="fade-up" delay={400} duration={0.8}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                flexWrap: 'wrap',
                width: '100%',
              }}>
                <Button variant="primary" size="lg" href="/kontakt">
                  Begär kostnadsfri offert
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  href="tel:0768899716"
                  onClick={(e) => {
                    if (window.innerWidth > 768) {
                      e.preventDefault();
                      setIsCallModalOpen(true);
                    }
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={18} />
                    Ring 076-889 97 16
                  </span>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── CALL MODAL POPUP ────────────────────────────────────── */}
      <CallModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
      />

      {/* ── SECTION 2: VÅRA TJÄNSTER (CLEAN 4 CARDS ON A ROW - NO PHOTOS) ───── */}
      <section
        id="tjanster"
        style={{
          background: '#f8fafc',
          padding: 'clamp(80px, 10vw, 120px) 0',
          borderTop: '1px solid #e2e8f0',
        }}
      >
        <div style={container}>
          {/* Authentic Split-Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '44px',
          }}>
            <div style={{ maxWidth: '580px' }}>
              <ScrollReveal animation="fade-right">
                <span style={{
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}>
                  Vad vi erbjuder
                </span>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.9rem, 3.6vw, 2.7rem)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  lineHeight: 1.18,
                }}>
                  Invändigt måleri, fasadmålning &amp; tapetsering i Åhus och Kristianstad
                </h2>
              </ScrollReveal>
            </div>

            <div style={{ maxWidth: '420px' }}>
              <ScrollReveal animation="fade-left" delay={150}>
                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '1rem',
                  lineHeight: 1.65,
                  margin: '0 0 12px 0',
                }}>
                  Från invändig målning och tapetsering till komplett fasadmålning i Åhus/Kristianstad med omnejd.
                </p>
                <Link
                  to="/tjanster"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--color-primary)',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    textDecoration: 'none',
                  }}
                >
                  Utforska alla tjänster <ArrowRight size={16} />
                </Link>
              </ScrollReveal>
            </div>
          </div>

          {/* Clean Architectural Icon-Centric Grid (4 cards on a row) */}
          <div className="services-showcase-grid">
            {services.map((svc: ServiceItem, index: number) => (
              <ScrollReveal key={svc.slug} animation="fade-up" delay={index * 80}>
                <Link
                  to={svc.href}
                  className="service-feature-card"
                  aria-label={`Läs mer om ${svc.title}`}
                >
                  {/* Bespoke Craft Line Icon */}
                  <div className="service-feature-icon">
                    <ServiceIcon
                      type={svc.slug}
                      color="var(--color-primary, #c28447)"
                      size={42}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="service-feature-title" style={{ marginTop: 0 }}>
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="service-feature-desc">
                    {svc.shortDescription}
                  </p>

                  {/* Clean Link Indicator */}
                  <div className="service-feature-link">
                    <span>Läs mer om tjänsten</span>
                    <ArrowRight size={16} />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: DIN LOKALA MÅLERIFIRMA / OM OSS ─────────────── */}
      <section style={{ background: '#ffffff', padding: 'clamp(60px, 8vw, 100px) 0', borderTop: '1px solid #e2e8f0' }}>
        <div style={container}>
          <div className="two-col" style={{
            display: 'grid',
            gridTemplateColumns: 'clamp(280px, 35%, 400px) 1fr',
            gap: '60px',
            alignItems: 'center',
          }}>
            {/* Left: Company Image Card */}
            <ScrollReveal animation="fade-left" duration={0.8}>
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '440px',
                margin: '0 auto',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(15, 23, 42, 0.08)',
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
                height: '460px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0',
              }}>
                <img
                  src={images.about.hero.url}
                  alt={images.about.hero.alt || 'J Måleri Åhus'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 75%',
                    borderRadius: '24px',
                    display: 'block',
                  }}
                />
              </div>
            </ScrollReveal>

            {/* Right: text */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <ScrollReveal animation="fade-right" duration={0.8}>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                  lineHeight: 1.2,
                  margin: '0 0 14px 0',
                }}>
                  Din lokala målerifirma i Åhus och Kristianstad
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="scale-x-left" delay={200} duration={0.6}>
                <span style={{ display: 'block', width: '60px', height: '3px', background: 'var(--color-primary)', borderRadius: '2px', margin: '0 0 24px' }} />
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={100}>
                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '1rem',
                  lineHeight: 1.75,
                  margin: '0 0 32px 0',
                }}>
                  J Måleri Åhus AB utgår från Åhus och hjälper privatpersoner, bostadsrättsföreningar och företag i Åhus, Kristianstad, Yngsjö, Degeberga och Bromölla med invändigt och utvändigt måleri, tapetsering, bredspackling, fönstermålning och fasadrenovering. Vi kombinerar över 15 års hantverkskunnande med kvalitetsfärger och noggrannhet i varje penseldrag, för ett perfekt och hållbart resultat från start till mål.
                </p>
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={200}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    'En och samma kontaktperson genom hela projektet',
                    'Tydliga offerter, fasta priser och direkt ROT avdrag (30%)',
                    'Noggrant underarbete och kvalitetsfärg för maximal livslängd',
                    'Lokal närvaro och personlig service i Åhus/Kristianstad med omnejd',
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle2 size={24} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ color: 'var(--color-text-dark)', fontWeight: 600, fontSize: '0.95rem' }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={250}>
                <div style={{ marginTop: '32px' }}>
                  <Button variant="dark" href="/om-oss">
                    Läs mer om oss
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: REFERENSER / PROJEKT ──────────────────────── */}
      <ProjectsGallery />

      {/* ── SECTION 5: HUR DET FUNGERAR (3-STEGS PROCESS MED PILAR) ── */}
      <section style={{
        background: '#ffffff',
        padding: 'clamp(60px, 8vw, 100px) 0',
        borderTop: '1px solid #e2e8f0',
      }}>
        <div style={container}>
          {/* Clean Authentic Split-Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '44px',
          }}>
            <div style={{ maxWidth: '540px' }}>
              <ScrollReveal animation="fade-right">
                <span style={{
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}>
                  Enkelt och tryggt
                </span>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  lineHeight: 1.2,
                }}>
                  Så går det till från idé till färdigt resultat
                </h2>
              </ScrollReveal>
            </div>

            <div style={{ maxWidth: '420px' }}>
              <ScrollReveal animation="fade-left" delay={150}>
                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '1rem',
                  lineHeight: 1.65,
                  margin: 0,
                }}>
                  Från första kontakt till färdigmålat resultat i tre enkla steg med full transparens och trygghet.
                </p>
              </ScrollReveal>
            </div>
          </div>

          <div className="steps-grid-wrapper" style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            gap: '0',
            textAlign: 'center',
          }}>
            {[
              {
                icon: Phone,
                title: '1. Kontakta oss',
                desc: 'Berätta om dina måleriplaner och idéer. Vi ger kostnadsfri rådgivning och bollar färg- och materialval.',
              },
              {
                icon: MapPin,
                title: '2. Platsbesök och offert',
                desc: 'Vi går igenom underlag och ytor på plats och tar fram en tydlig offert med fast pris och tidsplan.',
              },
              {
                icon: Paintbrush,
                title: '3. Vi målar',
                desc: 'Vi utför måleriarbetet enligt överenskommelse med hög kvalitet, täcker rent och lämnar ett perfekt resultat.',
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div key={i} style={{ display: 'contents' }}>
                <ScrollReveal animation="blur-in" delay={i * 150} duration={0.8}>
                  <div className="step-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: '1', maxWidth: '280px' }}>
                    <div style={{
                      width: '70px',
                      height: '70px',
                      background: 'var(--color-primary)',
                      borderRadius: 'var(--border-radius-md)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px',
                    }}>
                      <Icon size={28} color="#ffffff" />
                    </div>
                    <h3 style={{
                      color: 'var(--color-text-dark)',
                      fontWeight: 700,
                      fontSize: '1.15rem',
                      margin: '0 0 12px 0',
                    }}>
                      {title}
                    </h3>
                    <p style={{
                      color: 'var(--color-gray-600)',
                      fontSize: '0.95rem',
                      lineHeight: 1.65,
                      margin: 0,
                      maxWidth: '260px',
                    }}>
                      {desc}
                    </p>
                  </div>
                </ScrollReveal>
                {i < 2 && (
                  <div className="step-arrow">
                    <svg width="65" height="24" viewBox="0 0 65 24" fill="none" stroke="#C4C4C4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.75 }}>
                      <path d="M 5 12 C 20 10, 40 10, 58 11" />
                      <path d="M 49 5 C 52 8, 56 10, 58 11" />
                      <path d="M 48 18 C 51 15, 56 12, 58 11" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: MID CTA ──────────────────────────────────── */}
      <section style={{
        position: 'relative',
        padding: 'clamp(50px, 7vw, 80px) 0',
        textAlign: 'center',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(/cta-mid-section.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,31,46,0.88)' }} />
        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <ScrollReveal animation="scale-in">
            <h2 style={{
              color: 'var(--color-white)',
              fontWeight: 800,
              fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
              margin: '0 0 12px 0',
            }}>
              Nyfiken på vad ditt måleriprojekt kostar?
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '1rem',
              margin: '0 0 32px 0',
              lineHeight: 1.7,
            }}>
              Vi återkopplar med en kostnadsfri offert inom 24 timmar.
            </p>
            <Button variant="primary" size="lg" href="/kontakt">
              Begär offert
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SECTION 7: KUNDRECENSIONER ──────────────────────────── */}
      <section style={{
        background: '#f8fafc',
        padding: 'clamp(60px, 8vw, 100px) 0',
        borderTop: '1px solid #e2e8f0',
      }}>
        <div style={container}>
          {/* Clean Split-Header with Google Rating Badge */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '44px',
          }}>
            <div>
              <ScrollReveal animation="fade-right">
                <span style={{
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}>
                  Kundomdömen
                </span>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  lineHeight: 1.2,
                }}>
                  Vad säger våra kunder?
                </h2>
              </ScrollReveal>
            </div>

            <div>
              <ScrollReveal animation="fade-left" delay={100}>
                <a
                  href="https://www.google.com/maps?cid=8294812497722990006"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '0.92rem',
                    color: '#4b5563',
                    fontWeight: 500,
                    background: '#ffffff',
                    padding: '10px 18px',
                    borderRadius: '50px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
                    textDecoration: 'none',
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" style={{ flexShrink: 0 }}>
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.49 3.77v3.13h4.01c2.34-2.16 3.69-5.32 3.69-8.75z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.01-3.13c-1.11.75-2.53 1.19-3.95 1.19-3.04 0-5.61-2.05-6.53-4.82H1.31v3.23A12 12 0 0 0 12 24z" />
                    <path fill="#FBBC05" d="M5.47 14.33A7.16 7.16 0 0 1 5 12c0-.8.14-1.58.39-2.33V6.44H1.31A11.96 11.96 0 0 0 0 12c0 2.05.52 4 1.31 5.67l4.16-3.34z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.22 0 12 0A12 12 0 0 0 1.31 6.44l4.16 3.23a7.18 7.18 0 0 1 6.53-4.92z" />
                  </svg>
                  <span style={{ fontWeight: 700, color: '#111827' }}>5,0 / 5</span>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="#FBBC05" color="#FBBC05" />
                    ))}
                  </div>
                  <span style={{ color: 'var(--color-gray-600)', fontSize: '0.85rem' }}>9 omdömen på Google</span>
                </a>
              </ScrollReveal>
            </div>
          </div>

          {/* Elfsight Google Reviews Widget */}
          <div className="elfsight-app-78d9c3a7-9757-440c-bcbc-1d0e14155d1c" data-elfsight-app-lazy />
        </div>
      </section>

      {/* ── SECTION 8: VANLIGA FRÅGOR (FAQ - DARK CONTRAST BREAK) ── */}
      <section style={{
        background: '#0f172a',
        padding: 'clamp(70px, 9vw, 110px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Subtle decorative glow */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 85% 25%, rgba(194, 132, 71, 0.12) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />
        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <FAQAccordion
            items={homeFaqItems}
            title="Vanliga frågor"
            subtitle="Här hittar du svar på vanliga funderingar kring offerter, ROT avdrag och hur vi arbetar."
            buttonText="Kontakta oss direkt"
            buttonLink="/kontakt"
            dark={true}
          />
        </div>
      </section>

      {/* ── SECTION 9: SERVICEOMRÅDE, NAP & GOOGLE MAPS-KARTA ──── */}
      <section
        id="omrade"
        style={{
          background: '#ffffff',
          padding: 'clamp(64px, 8vw, 100px) 0',
          borderTop: '1px solid #e2e8f0',
        }}
      >
        <div style={container}>
          <div
            className="two-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.15fr',
              gap: '48px',
              alignItems: 'center',
            }}
          >
            {/* Left: Exact NAP & Service Areas matching GBP */}
            <ScrollReveal animation="fade-right">
              <div>
                <span style={{
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}>
                  Här hittar du oss
                </span>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.2,
                  margin: '0 0 14px 0',
                }}>
                  Målare i Åhus, Kristianstad &amp; nordöstra Skåne
                </h2>
                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '0.98rem',
                  lineHeight: 1.7,
                  margin: '0 0 24px 0',
                }}>
                  J Måleri Åhus AB utgår från Åhus och utför måleri-, spacklings- och tapetseringsarbeten i Åhus, Kristianstad, Yngsjö, Degeberga och Bromölla med omnejd.
                </p>

                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '22px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  marginBottom: '24px',
                }}>
                  <div style={{ fontWeight: 700, color: 'var(--color-text-dark)', fontSize: '1.05rem' }}>
                    J Måleri Åhus AB
                  </div>

                  <a
                    href="tel:0768899716"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      color: 'var(--color-text-dark)',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      textDecoration: 'none',
                    }}
                  >
                    <Phone size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                    <span>076-889 97 16</span>
                  </a>

                  <a
                    href="mailto:Info@jmaleri.se"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      color: 'var(--color-gray-600)',
                      fontSize: '0.95rem',
                      textDecoration: 'none',
                    }}
                  >
                    <Mail size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                    <span>Info@jmaleri.se</span>
                  </a>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-gray-600)', fontSize: '0.95rem' }}>
                    <MapPin size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                    <span>Serviceområde: Åhus, Kristianstad, Yngsjö, Degeberga &amp; Bromölla</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-gray-600)', fontSize: '0.95rem' }}>
                    <Clock size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                    <span>Öppettider: Måndag–Fredag 07:00–16:00</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                  <Button variant="primary" href="/kontakt">
                    Begär fri offert
                  </Button>
                  <a
                    href="https://www.google.com/maps?cid=8294812497722990006"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: 'var(--color-primary)',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      textDecoration: 'none',
                    }}
                  >
                    Visa vår Google-profil <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Embedded GBP Google Maps */}
            <ScrollReveal animation="fade-left" delay={120}>
              <div style={{
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                boxShadow: '0 14px 36px rgba(15, 23, 42, 0.08)',
                background: '#f8fafc',
                height: '380px',
              }}>
                <iframe
                  title="J Måleri Åhus AB på Google Maps"
                  src="https://maps.google.com/maps?q=J%20M%C3%A5leri%20%C3%85hus%20AB%20%C3%85hus&cid=8294812497722990006&t=&z=11&ie=UTF8&iwloc=B&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── SOCIAL MEDIA BANNER ─────────────────────────────────── */}
      <SocialBanner />

      {/* ── SECTION 10: CTA BANNER ───────────────────────────────── */}
      <CTABanner />

      {/* ── STYLES ───────────────────────────────── */}
      <style>{`
        .steps-grid-wrapper {
          display: flex;
          align-items: flex-start;
          justify-content: center;
        }
        .step-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 70px;
        }
        @media (max-width: 768px) {
          .two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
          .steps-grid-wrapper { flex-direction: column !important; align-items: center !important; gap: 24px !important; }
          .step-arrow {
            transform: rotate(90deg);
          }
        }
      `}</style>
    </main>
  );
}
