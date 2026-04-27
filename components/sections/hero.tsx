"use client"

import { CONFIG } from "@/lib/config"

export function Hero() {
  return (
    <>
      <style>{`
        /* ── Base ── */
        .hero-wrap {
          background: linear-gradient(160deg, #f4efec 0%, #ede6e0 50%, #e8ddd5 100%);
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }
        /* Grain */
        .hero-wrap::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 180px;
          opacity: 0.05;
          pointer-events: none;
          z-index: 0;
        }
        /* Glow orb */
        .hero-wrap::after {
          content: '';
          position: absolute;
          top: -20%; right: -10%;
          width: 70%; height: 120%;
          background: radial-gradient(ellipse at center, rgba(237,216,150,0.12) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        /* ─────────────────────────────────────────
           MOBILE LAYOUT — photo as background
        ───────────────────────────────────────── */
        .hero-inner {
          position: relative;
          z-index: 1;
          flex: 1;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          min-height: 100svh;
        }

        /* Photo sits absolute, taller zone so face shows clearly */
        .hero-img-col {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 80%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          pointer-events: none;
          z-index: 0;
        }
        .hero-photo-scene {
          position: relative;
          height: 100%;
          width: 100%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }
        .hero-photo-seamless {
          height: 100%;
          width: 100%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }
        .hero-photo-seamless img {
          height: 85%;
          width: auto;
          max-width: 68%;
          display: block;
          object-fit: contain;
          object-position: bottom center;
          animation: heroFadeUp 1s 0.05s ease both;
          filter: drop-shadow(0 16px 32px rgba(148,110,61,0.1));
        }

        /* Gradient: only fades the very bottom edge of the photo */
        .hero-photo-fade {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 35%;
          background: linear-gradient(to bottom,
            transparent 0%,
            rgba(235,226,218,0.75) 65%,
            rgba(235,226,218,1) 100%
          );
          pointer-events: none;
        }

        /* Text anchored lower — starts at 68% of viewport */
        .hero-text-col {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          margin-top: 72svh;
          padding: 32px 24px 44px;
          background: linear-gradient(to top,
            rgba(235,226,218,1) 70%,
            rgba(235,226,218,0) 100%
          );
        }

        /* ── Decorative elements (mobile) ── */
        /* Large thin ring top-right */
        .hero-deco-ring {
          position: absolute;
          width: 130px; height: 130px;
          border-radius: 50%;
          border: 1px solid rgba(148,110,61,0.18);
          top: 6%; right: 6%;
          pointer-events: none;
          animation: rotateSlow 24s linear infinite;
        }
        .hero-deco-ring::after {
          content: '';
          position: absolute;
          width: 5px; height: 5px;
          background: #946e3d;
          border-radius: 50%;
          top: -2.5px; left: 50%;
          transform: translateX(-50%);
          opacity: 0.55;
        }
        /* Second smaller ring, offset */
        .hero-deco-ring2 {
          position: absolute;
          width: 72px; height: 72px;
          border-radius: 50%;
          border: 1px solid rgba(148,110,61,0.12);
          top: 4%; right: 28%;
          pointer-events: none;
          animation: rotateSlow 18s linear infinite reverse;
        }
        /* Amber blob left */
        .hero-deco-blob {
          position: absolute;
          top: 42%; left: 5%;
          width: 38px; height: 38px;
          border-radius: 50%;
          background: rgba(237,216,150,0.55);
          filter: blur(3px);
          pointer-events: none;
          animation: floatBlob 5s ease-in-out infinite;
        }
        /* Tiny dot accent right */
        .hero-deco-dot {
          position: absolute;
          top: 22%; right: 22%;
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #946e3d;
          opacity: 0.35;
          pointer-events: none;
        }

        /* Text elements */
        .hero-eyebrow {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 14px;
          animation: heroFadeUp 0.8s ease both;
        }
        .hero-eyebrow-line { width: 24px; height: 1px; background: #946e3d; }
        .hero-eyebrow-text {
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.3em; text-transform: uppercase;
          color: #946e3d; font-family: var(--font-sans), sans-serif;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(148,110,61,0.1); color: #946e3d;
          padding: 5px 14px; border-radius: 100px;
          margin-bottom: 16px;
          animation: heroFadeUp 0.8s 0.1s ease both;
          width: fit-content;
          border: 1px solid rgba(148,110,61,0.22);
        }
        .hero-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #946e3d; animation: pulseDot 2s infinite;
        }
        .hero-badge-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
          text-transform: uppercase; font-family: var(--font-sans), sans-serif;
        }
        .hero-title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(2.6rem, 11vw, 5.5rem);
          font-weight: 600; line-height: 0.9;
          text-transform: uppercase; color: #946e3d;
          margin-bottom: 6px;
          animation: heroFadeUp 0.9s 0.15s ease both;
          letter-spacing: -0.02em;
        }
        .hero-title-rosa { color: #cd7778; }
        .hero-title-sub {
          display: block;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.52rem, 2.2vw, 0.68rem);
          font-weight: 400; letter-spacing: 0.4em;
          text-transform: uppercase; color: #565455;
          margin-top: 10px; opacity: 0.65; line-height: 1.4;
        }
        .hero-name {
          display: block;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.48rem, 2vw, 0.62rem);
          font-weight: 300; letter-spacing: 0.42em;
          text-transform: uppercase; color: #946e3d;
          margin: 14px 0 18px;
          animation: heroFadeUp 0.9s 0.2s ease both;
        }
        .hero-subtitle {
          font-family: var(--font-sans), sans-serif;
          font-size: 0.92rem; line-height: 1.75;
          color: #565455; max-width: 380px;
          margin-bottom: 28px;
          animation: heroFadeUp 0.9s 0.25s ease both;
          opacity: 0.82;
        }
        .hero-cta-row {
          display: flex; gap: 10px; flex-wrap: wrap;
          animation: heroFadeUp 0.9s 0.35s ease both;
        }
        .hero-cta-primary {
          display: inline-flex; align-items: center;
          background: #946e3d; color: white;
          padding: 14px 30px; border-radius: 100px;
          font-family: var(--font-sans), sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.2em; text-transform: uppercase;
          text-decoration: none;
          transition: background 0.25s, box-shadow 0.25s, transform 0.2s;
          box-shadow: 0 8px 24px rgba(148,110,61,0.35);
        }
        .hero-cta-primary:hover {
          background: #7a5a2e;
          box-shadow: 0 12px 36px rgba(148,110,61,0.48);
          transform: translateY(-1px);
        }
        .hero-cta-secondary {
          display: inline-flex; align-items: center;
          background: transparent; color: #946e3d;
          padding: 14px 26px; border-radius: 100px;
          font-family: var(--font-sans), sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase;
          text-decoration: none;
          border: 1.5px solid rgba(148,110,61,0.32);
          transition: border-color 0.25s, background 0.25s;
        }
        .hero-cta-secondary:hover {
          border-color: #946e3d;
          background: rgba(148,110,61,0.06);
        }
        .hero-stats {
          display: flex; gap: 20px; margin-top: 28px;
          padding-top: 20px; border-top: 1px solid rgba(148,110,61,0.15);
          animation: heroFadeUp 0.9s 0.4s ease both;
        }
        .hero-stat-num {
          font-family: var(--font-serif), serif;
          font-size: 1.5rem; font-weight: 600; color: #946e3d; line-height: 1;
        }
        .hero-stat-label {
          font-family: var(--font-sans), sans-serif;
          font-size: 9px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: #565455; opacity: 0.6; margin-top: 4px;
        }

        /* ── Keyframes ── */
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes floatBlob {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }

        /* ─────────────────────────────────────────
           DESKTOP LAYOUT (≥ 1024px) — side by side
        ───────────────────────────────────────── */
        @media (min-width: 1024px) {
          .hero-inner {
            display: grid;
            grid-template-columns: 48fr 52fr;
            gap: 0;
            padding: 0 72px;
            align-items: end;
            min-height: 100svh;
          }
          /* Reset mobile absolute positioning */
          .hero-img-col {
            position: relative;
            top: auto; left: auto; right: auto;
            height: auto;
            align-items: flex-end;
            justify-content: flex-end;
            pointer-events: auto;
            z-index: 1;
            order: 2;
          }
          .hero-photo-scene {
            height: auto;
            align-items: flex-end;
          }
          .hero-photo-seamless {
            height: auto;
            width: min(680px, 52vw);
          }
          .hero-photo-seamless img {
            width: 100%;
            height: auto;
            max-height: 90vh;
            object-fit: contain;
            filter: drop-shadow(0 24px 48px rgba(148,110,61,0.14));
          }
          .hero-photo-fade { display: none; }
          .hero-deco-ring  { width: 160px; height: 160px; top: 14%; right: -24px; }
          .hero-deco-ring2 { width: 90px; height: 90px; top: 10%; right: 18%; }
          .hero-deco-blob  { top: auto; bottom: 30%; left: -10px; }
          .hero-deco-dot   { top: 26%; right: 16%; }

          /* Text col back to normal flow */
          .hero-text-col {
            position: relative;
            z-index: 1;
            order: 1;
            margin-top: 0;
            padding: 96px 0 80px;
            background: none;
          }
          .hero-title {
            font-size: clamp(3rem, 5.5vw, 5.5rem);
          }
          .hero-photo-glow {
            position: absolute;
            bottom: 0; left: 50%;
            transform: translateX(-50%);
            width: 90%; height: 45%;
            background: radial-gradient(ellipse at bottom center, rgba(237,216,150,0.2) 0%, transparent 70%);
            pointer-events: none;
          }
        }
      `}</style>

      <section id="hero" className="hero-wrap">
        <div className="hero-inner">

          <div className="hero-img-col">
            <div className="hero-photo-scene">
              <div className="hero-deco-ring" />
              <div className="hero-deco-ring2" />
              <div className="hero-deco-blob" />
              <div className="hero-deco-dot" />
              <div className="hero-photo-glow" />
              <div className="hero-photo-seamless">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://i.imgur.com/PKkhMU3.png"
                  alt={`${CONFIG.nome} — Nutricionista especialista em TEA e TDAH`}
                />
              </div>
              {/* Fade overlay (mobile only) */}
              <div className="hero-photo-fade" />
            </div>
          </div>

          {/* ── Text column ── */}
          <div className="hero-text-col">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span className="hero-badge-label">Vagas Abertas</span>
            </div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line" />
              <span className="hero-eyebrow-text">Especialista em TEA &amp; TDAH</span>
            </div>
            <h1 className="hero-title">
              Autismo<br />
              <span className="hero-title-rosa">&amp; Nutrição</span>
              <span className="hero-title-sub">Da Teoria à Prática</span>
            </h1>
            <span className="hero-name">Joice L Mazzini · Nutricionista</span>
            <p className="hero-subtitle">
              Atendimento especializado em Autismo, TDAH, seletividade alimentar
              e suplementação individualizada para famílias atípicas.
            </p>
            <div className="hero-cta-row">
              <a href={CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="hero-cta-primary">
                Agendar Consulta
              </a>
              <a href="#sobre" className="hero-cta-secondary">Saiba mais</a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">13+</div>
                <div className="hero-stat-label">Anos de Exp.</div>
              </div>
              <div>
                <div className="hero-stat-num">500+</div>
                <div className="hero-stat-label">Famílias</div>
              </div>
              <div>
                <div className="hero-stat-num">100%</div>
                <div className="hero-stat-label">Online</div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
