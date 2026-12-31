import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CompanySection from "./components/CompanySection";
import Leadership from "./components/Leadership";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

        /* ============================================================
           DESIGN TOKENS
        ============================================================ */
        :root{
          --navy-900:#040d1f;
          --navy-800:#061329;
          --navy-700:#0b2145;
          --navy-600:#102e57;
          --navy-500:#1a3d6e;

          --gold-100:#fff6d9;
          --gold-200:#f8e4a8;
          --gold-300:#e9c97a;
          --gold-400:#d6ae57;
          --gold-500:#c6a45b;
          --gold-600:#a47f35;

          --ink-900:#0b1a33;
          --ink-700:#10213d;
          --ink-500:#334155;
          --ink-400:#475569;
          --ink-300:#64748b;
          --muted:#94a3b8;

          --line:#e2e8f0;
          --line-soft:#eef2f7;
          --surface:#ffffff;
          --surface-2:#f8fafc;

          --radius-sm:10px;
          --radius:16px;
          --radius-lg:22px;
          --radius-pill:999px;

          --shadow-xs:0 2px 6px rgba(15,35,70,.05);
          --shadow-sm:0 6px 18px rgba(15,35,70,.07);
          --shadow-md:0 14px 34px rgba(15,35,70,.09);
          --shadow-lg:0 22px 55px rgba(15,35,70,.11);
          --shadow-gold:0 14px 30px rgba(198,164,91,.35);

          --ease:cubic-bezier(.22,.61,.36,1);
          --dur:.28s;

          font-family:'DM Sans',sans-serif;
          color:var(--ink-700);
          background:var(--surface);
          font-synthesis:none;
          text-rendering:optimizeLegibility;
          -webkit-font-smoothing:antialiased;
          -moz-osx-font-smoothing:grayscale;
          scroll-behavior:smooth;
        }

        /* ============================================================
           BASE / RESET
        ============================================================ */
        *{box-sizing:border-box}
        html{scroll-behavior:smooth;scroll-padding-top:88px}
        body{
          margin:0;
          min-width:320px;
          background:
            radial-gradient(1200px 600px at 100% -10%,rgba(198,164,91,.06),transparent 60%),
            var(--surface);
          color:var(--ink-700);
        }
        img{max-width:100%;height:auto;display:block}
        a{color:inherit;text-decoration:none}
        button{font:inherit}
        p{line-height:1.75;color:var(--ink-400)}
        h1,h2,h3,h4{font-family:'Manrope','DM Sans',sans-serif;color:var(--ink-900)}
        h1{font-size:clamp(2.2rem,5vw,4rem);line-height:1.08;letter-spacing:-.025em}
        h2{font-size:clamp(1.8rem,3.5vw,2.8rem);line-height:1.15;letter-spacing:-.015em}
        h3{font-size:clamp(1.15rem,1.8vw,1.4rem);line-height:1.3}
        ::selection{background:var(--gold-300);color:var(--navy-900)}
        a,button,input{-webkit-tap-highlight-color:transparent}
        :focus-visible{
          outline:3px solid rgba(198,164,91,.75);
          outline-offset:3px;
          border-radius:6px;
        }

        /* ============================================================
           LAYOUT UTILITIES
        ============================================================ */
        .container{width:min(1200px,92%);margin-inline:auto}
        .section-pad{padding:96px 0}
        @media(max-width:768px){.section-pad{padding:64px 0}}
        main > section:not(.hero-section){padding:96px 0}
        @media(max-width:768px){
          main > section:not(.hero-section){padding:64px 0}
        }

        /* ============================================================
           DECORATIVE HELPERS
        ============================================================ */
        .gold-text{
          background:linear-gradient(100deg,var(--gold-200) 0%,var(--gold-400) 48%,var(--gold-100) 100%);
          -webkit-background-clip:text;
          background-clip:text;
          color:transparent;
        }
        .divider-gold{
          width:64px;height:2px;border-radius:2px;
          background:linear-gradient(90deg,var(--gold-400),var(--gold-200));
        }

        /* ============================================================
           HERO
        ============================================================ */
        .hero-section{
          position:relative;
          background:
            radial-gradient(ellipse at 80% 15%,rgba(20,95,150,.35),transparent 38%),
            radial-gradient(ellipse at 10% 90%,rgba(198,164,91,.14),transparent 45%),
            linear-gradient(125deg,var(--navy-900),var(--navy-700) 60%,var(--navy-600));
        }
        .hero-grid{
          opacity:.55;
          background-image:
            linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),
            linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);
          background-size:58px 58px;
          -webkit-mask-image:linear-gradient(to bottom,black,transparent 92%);
          mask-image:linear-gradient(to bottom,black,transparent 92%);
        }

        /* ============================================================
           BUTTONS
        ============================================================ */
        .btn{
          display:inline-flex;align-items:center;justify-content:center;gap:8px;
          padding:14px 28px;
          border-radius:var(--radius-pill);
          font-weight:700;font-size:14px;letter-spacing:.01em;
          text-decoration:none;cursor:pointer;
          border:1px solid transparent;
          transition:transform var(--dur) var(--ease),
                     box-shadow var(--dur) var(--ease),
                     background-color var(--dur) var(--ease),
                     border-color var(--dur) var(--ease);
        }
        .btn-primary{
          background:linear-gradient(100deg,var(--gold-400),var(--gold-200));
          color:var(--navy-900);
          box-shadow:0 6px 18px rgba(198,164,91,.28);
        }
        .btn-primary:hover{
          transform:translateY(-2px);
          box-shadow:var(--shadow-gold);
        }
        .btn-primary:active{transform:translateY(0)}
        .btn-ghost{
          background:transparent;
          border-color:rgba(255,255,255,.25);
          color:#fff;
        }
        .btn-ghost:hover{
          border-color:var(--gold-300);
          color:var(--gold-200);
          transform:translateY(-2px);
        }

        /* ============================================================
           COMPANY CARDS
        ============================================================ */
        .company-card{
          position:relative;
          transition:transform var(--dur) var(--ease),
                     box-shadow var(--dur) var(--ease),
                     border-color var(--dur) var(--ease);
        }
        .company-card:hover{
          transform:translateY(-6px);
          box-shadow:var(--shadow-lg);
          border-color:rgba(198,164,91,.55);
        }
        .company-card::after{
          content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;
          background:linear-gradient(135deg,rgba(198,164,91,.10),transparent 45%);
          opacity:0;transition:opacity var(--dur) var(--ease);
        }
        .company-card:hover::after{opacity:1}

        /* ============================================================
           EYEBROW
        ============================================================ */
        .eyebrow{
          display:flex;align-items:center;gap:12px;
          margin-bottom:18px;
          color:var(--gold-600);
          font-size:10px;font-weight:800;letter-spacing:.25em;
          text-transform:uppercase;
        }
        .eyebrow:before{
          content:'';display:inline-block;
          width:36px;height:1px;background:var(--gold-500);
        }

        /* ============================================================
           CONTACT CARDS
        ============================================================ */
        .contact-card{
          display:flex;align-items:center;gap:15px;
          border:1px solid var(--line);
          border-radius:var(--radius);
          background:var(--surface);
          padding:20px;
          box-shadow:var(--shadow-xs);
          transition:transform var(--dur) var(--ease),
                     border-color var(--dur) var(--ease),
                     box-shadow var(--dur) var(--ease);
        }
        .contact-card:hover{
          transform:translateY(-3px);
          border-color:var(--gold-400);
          box-shadow:var(--shadow-md);
        }
        .contact-card small{
          display:block;color:var(--muted);
          font-size:10px;font-weight:700;letter-spacing:.14em;
          text-transform:uppercase;
        }
        .contact-card b{
          display:block;margin-top:5px;
          color:#10284b;font-size:13px;font-weight:700;
        }
        .contact-icon{
          display:grid;width:48px;height:48px;flex-shrink:0;
          place-items:center;border-radius:12px;
          background:linear-gradient(135deg,rgba(198,164,91,.16),rgba(198,164,91,.05));
          transition:transform var(--dur) var(--ease);
        }
        .contact-card:hover .contact-icon{transform:scale(1.06)}
        .contact-icon svg{width:21px}

        /* ============================================================
           ABOUT PANEL
        ============================================================ */
        .about-panel{isolation:isolate;border-radius:var(--radius-lg)}
        .about-panel > img,.about-panel > .absolute{z-index:-1}

        /* ============================================================
           SCROLLBAR
        ============================================================ */
        ::-webkit-scrollbar{width:10px;height:10px}
        ::-webkit-scrollbar-track{background:#f1f5f9}
        ::-webkit-scrollbar-thumb{
          background:linear-gradient(180deg,var(--gold-400),var(--gold-500));
          border-radius:10px;
          border:2px solid #f1f5f9;
        }
        ::-webkit-scrollbar-thumb:hover{background:var(--gold-600)}
        *{scrollbar-width:thin;scrollbar-color:var(--gold-500) #f1f5f9}

        /* ============================================================
           MOTION PREFERENCES
        ============================================================ */
        @media(prefers-reduced-motion:reduce){
          *,*:before,*:after{
            scroll-behavior:auto!important;
            animation-duration:.01ms!important;
            animation-iteration-count:1!important;
            transition-duration:.01ms!important;
          }
        }

        /* ============================================================
           PRINT
        ============================================================ */
        @media print{
          .hero-grid,.btn,::-webkit-scrollbar{display:none!important}
          body{background:#fff}
        }
      `}</style>

      <Navbar />
      <main>
        <Hero />
        <About />
        <CompanySection />
        <Leadership />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
