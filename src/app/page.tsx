"use client"

import { useState, useEffect, useRef, ReactNode } from "react";

const COLORS = {
    bg: "#0a0c0a",
    bgCard: "#151915",
    bgCardHover: "#1a1f1a",
    border: "#1f241f",
    borderHover: "#2a322a",
    lime: "#D4E815",
    limeLight: "#dff02a",
    limeDim: "#b5c912",
    limeGlow: "rgba(212, 232, 21, 0.12)",
    white: "#eef0ee",
    grey: "#6b726b",
    greyLight: "#8a928a",
    greyDark: "#3a3f3a",
};

function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
            { threshold }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
    const [ref, visible] = useInView();
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(28px)",
                transition: `opacity 0.7s cubic-bezier(0.23,1,0.32,1) ${delay}s, transform 0.7s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
            }}
        >
            {children}
        </div>
    );
}

function ChipIcon({ color, size = 20 }: { color: string; size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill={color} opacity="0.85" />
            <circle cx="12" cy="12" r="10" stroke="#fff" strokeWidth="1.2" opacity="0.25" />
            <circle cx="12" cy="12" r="6" stroke="#fff" strokeWidth="0.8" opacity="0.2" />
            <rect x="1" y="11" width="4" height="2" rx="1" fill="#fff" opacity="0.2" />
            <rect x="19" y="11" width="4" height="2" rx="1" fill="#fff" opacity="0.2" />
            <rect x="11" y="1" width="2" height="4" rx="1" fill="#fff" opacity="0.2" />
            <rect x="11" y="19" width="2" height="4" rx="1" fill="#fff" opacity="0.2" />
        </svg>
    );
}

function Nav() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", h);
        return () => window.removeEventListener("scroll", h);
    }, []);

    return (
        <nav style={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
            padding: "16px 32px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            background: scrolled ? "rgba(10,12,10,0.92)" : "transparent",
            backdropFilter: scrolled ? "blur(20px)" : "none",
            borderBottom: scrolled ? `1px solid ${COLORS.border}` : "1px solid transparent",
            transition: "all 0.3s ease",
        }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: COLORS.lime,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 800, color: "#0a0c0a",
                    boxShadow: `0 0 24px ${COLORS.limeGlow}`,
                }}>CS</div>
                <span style={{ fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.3px", color: COLORS.white }}>
          Chips Story
        </span>
            </div>
            <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
                <a href="#features" style={{ color: COLORS.greyLight, textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>Features</a>
                <a href="#how" style={{ color: COLORS.greyLight, textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>How it works</a>
                <a href="#waitlist" style={{
                    padding: "10px 24px", borderRadius: 50,
                    background: COLORS.lime,
                    color: "#0a0c0a", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none",
                    boxShadow: `0 0 30px ${COLORS.limeGlow}`,
                    transition: "transform 0.3s, box-shadow 0.3s",
                }}>Join Waitlist</a>
            </div>
        </nav>
    );
}

function Hero() {
    return (
        <section style={{
            minHeight: "100vh", display: "flex", flexDirection: "column",
            justifyContent: "center", alignItems: "center", textAlign: "center",
            padding: "140px 24px 60px", position: "relative", overflow: "hidden",
        }}>
            <div style={{
                position: "absolute", top: "-30%", left: "50%", transform: "translateX(-50%)",
                width: 900, height: 900, borderRadius: "50%",
                background: `radial-gradient(circle, ${COLORS.limeGlow} 0%, transparent 65%)`,
                pointerEvents: "none",
            }} />
            <div style={{
                position: "absolute", inset: 0, opacity: 0.015, pointerEvents: "none",
                backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 3px)`,
                backgroundSize: "100% 4px",
            }} />

            <FadeIn>
                <div style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    padding: "8px 20px", borderRadius: 50,
                    border: `1px solid rgba(212,232,21,0.25)`,
                    background: "rgba(212,232,21,0.06)",
                    fontSize: "0.85rem", color: COLORS.lime, fontWeight: 500,
                    marginBottom: 32,
                }}>
          <span style={{
              width: 6, height: 6, borderRadius: "50%", background: COLORS.lime,
              animation: "pulse 2s infinite",
          }} />
                    Beta now live
                </div>
            </FadeIn>

            <FadeIn delay={0.1}>
                <h1 style={{
                    fontSize: "clamp(2.8rem, 7vw, 5rem)", fontWeight: 900,
                    lineHeight: 1.05, letterSpacing: -2, maxWidth: 780,
                    color: COLORS.white,
                }}>
                    Track your{" "}
                    <span style={{
                        color: COLORS.lime,
                    }}>poker tournament</span>{" "}
                    journey
                </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
                <p style={{
                    fontSize: "1.15rem", color: COLORS.grey, maxWidth: 500,
                    margin: "24px auto 40px", lineHeight: 1.7, fontWeight: 300,
                }}>
                    Snap your chips at every break. Watch your stack evolve across tournaments. Know exactly where you stand.
                </p>
            </FadeIn>

            <FadeIn delay={0.3}>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
                    <a href="#waitlist" style={{
                        padding: "14px 32px", borderRadius: 50,
                        background: COLORS.lime,
                        color: "#0a0c0a", fontWeight: 700, fontSize: "1rem", textDecoration: "none",
                        boxShadow: `0 4px 30px ${COLORS.limeGlow}`,
                        transition: "transform 0.3s",
                    }}>Join the Waitlist</a>
                    <a href="#how" style={{
                        padding: "14px 32px", borderRadius: 50,
                        background: "transparent", color: COLORS.white,
                        border: `1px solid ${COLORS.border}`,
                        fontWeight: 600, fontSize: "1rem", textDecoration: "none",
                        transition: "border-color 0.3s",
                    }}>See how it works</a>
                </div>
            </FadeIn>

            <FadeIn delay={0.5}>
                <PhoneMockup />
            </FadeIn>

            <style>{`@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.3} }`}</style>
        </section>
    );
}

function PhoneMockup() {
    return (
        <div style={{
            marginTop: 64, width: 260, height: 520, borderRadius: 36,
            background: COLORS.bgCard, border: `2px solid ${COLORS.border}`,
            padding: 12, position: "relative",
            boxShadow: `0 40px 80px rgba(0,0,0,0.6), 0 0 80px ${COLORS.limeGlow}`,
        }}>
            <div style={{
                width: 100, height: 24, background: COLORS.bg,
                borderRadius: "0 0 14px 14px",
                position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
            }} />
            <div style={{
                width: "100%", height: "100%", background: "#111411",
                borderRadius: 26, overflow: "hidden", display: "flex",
                flexDirection: "column", padding: "40px 14px 14px",
            }}>
        <span style={{ fontSize: "0.6rem", color: COLORS.grey, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
          Tournament Progress
        </span>
                <span style={{ fontSize: "0.95rem", fontWeight: 700, color: COLORS.white, marginTop: 6, marginBottom: 16 }}>
          WSOP Europe — Day 2
        </span>

                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                    <svg viewBox="0 0 230 130" fill="none" style={{ width: "100%", height: 130 }}>
                        <defs>
                            <linearGradient id="lg" x1="0" y1="0" x2="0" y2="130">
                                <stop offset="0%" stopColor={COLORS.lime} stopOpacity="0.2" />
                                <stop offset="100%" stopColor={COLORS.lime} stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path d="M0,110 L28,95 L56,102 L84,65 L112,78 L140,35 L168,48 L196,18 L230,25 L230,130 L0,130Z" fill="url(#lg)" />
                        <path d="M0,110 L28,95 L56,102 L84,65 L112,78 L140,35 L168,48 L196,18 L230,25" stroke={COLORS.lime} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        <circle cx="196" cy="18" r="4" fill={COLORS.lime} />
                        <circle cx="196" cy="18" r="9" fill="none" stroke={COLORS.lime} strokeOpacity="0.25" strokeWidth="1.5" />
                    </svg>

                    <div style={{ display: "flex", gap: 5, marginTop: 14, flexWrap: "wrap" }}>
                        {[
                            { color: "#C9A84C", label: "5K × 3" },
                            { color: "#3B8DD4", label: "1K × 12" },
                            { color: "#D44B4B", label: "500 × 8" },
                            { color: "#555", label: "100 × 20" },
                        ].map((c, i) => (
                            <span key={i} style={{
                                display: "inline-flex", alignItems: "center", gap: 4,
                                padding: "3px 8px", borderRadius: 16,
                                background: `${c.color}18`, fontSize: "0.55rem",
                                fontWeight: 600, color: c.color, fontFamily: "monospace",
                            }}>
                <ChipIcon color={c.color} size={12} />
                                {c.label}
              </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function Features() {
    const features = [
        { icon: "📸", title: "Snap at every break", desc: "Take a quick photo of your chip stack during tournament breaks. Enter your counts in seconds." },
        { icon: "📈", title: "Visual progression", desc: "Watch your stack size evolve across rounds and tournaments with clear, beautiful graphs." },
        { icon: "🤖", title: "AI chip counting", desc: "Coming soon — our AI will count your chips from the photo automatically. No manual entry needed." },
        { icon: "🏆", title: "Tournament history", desc: "See your performance across every tournament. Spot trends and patterns in your game." },
        { icon: "⚡", title: "Works offline", desc: "No internet at the casino? No problem. Chips Story works fully offline and syncs later." },
        { icon: "🎯", title: "Any chip set", desc: "Works with every casino's chips. Map denomination to color once per tournament and go." },
    ];

    return (
        <section id="features" style={{ padding: "100px 24px", maxWidth: 1080, margin: "0 auto" }}>
            <FadeIn>
                <p style={{ fontSize: "0.8rem", color: COLORS.lime, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3, textAlign: "center", marginBottom: 14 }}>
                    Features
                </p>
                <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, textAlign: "center", letterSpacing: -1, color: COLORS.white, marginBottom: 56 }}>
                    Everything you need to track your game
                </h2>
            </FadeIn>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
                {features.map((f, i) => (
                    <FadeIn key={i} delay={i * 0.08}>
                        <div style={{
                            background: COLORS.bgCard, border: `1px solid ${COLORS.border}`,
                            borderRadius: 14, padding: "32px 24px",
                            transition: "all 0.35s cubic-bezier(0.23,1,0.32,1)",
                            cursor: "default", height: "100%",
                        }}
                             onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
                                 e.currentTarget.style.transform = "translateY(-4px)";
                                 e.currentTarget.style.borderColor = COLORS.lime + "40";
                                 e.currentTarget.style.background = COLORS.bgCardHover;
                             }}
                             onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
                                 e.currentTarget.style.transform = "translateY(0)";
                                 e.currentTarget.style.borderColor = COLORS.border;
                                 e.currentTarget.style.background = COLORS.bgCard;
                             }}
                        >
                            <div style={{
                                width: 44, height: 44, borderRadius: 10,
                                background: COLORS.limeGlow,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontSize: "1.3rem", marginBottom: 18,
                            }}>{f.icon}</div>
                            <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: COLORS.white, marginBottom: 8 }}>{f.title}</h3>
                            <p style={{ fontSize: "0.88rem", color: COLORS.grey, lineHeight: 1.65, fontWeight: 300 }}>{f.desc}</p>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}

function HowItWorks() {
    const steps = [
        { title: "Set up your tournament", desc: "Enter the tournament name and map each chip color to its denomination. Takes 30 seconds — once per event." },
        { title: "Snap your stack at every break", desc: "Photograph your chips and enter the count per denomination. Quick, simple, done before the coffee's ready." },
        { title: "Track your journey", desc: "Watch your stack progression graph update in real time. See how you're performing across rounds and tournaments." },
    ];

    return (
        <section id="how" style={{ padding: "100px 24px", maxWidth: 700, margin: "0 auto" }}>
            <FadeIn>
                <p style={{ fontSize: "0.8rem", color: COLORS.lime, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3, textAlign: "center", marginBottom: 14 }}>
                    How it works
                </p>
                <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, textAlign: "center", letterSpacing: -1, color: COLORS.white, marginBottom: 56 }}>
                    Three steps. Every break.
                </h2>
            </FadeIn>

            <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "relative" }}>
                <div style={{
                    position: "absolute", left: 27, top: 36, bottom: 36, width: 2,
                    background: `linear-gradient(to bottom, ${COLORS.lime}, ${COLORS.border})`,
                }} />
                {steps.map((s, i) => (
                    <FadeIn key={i} delay={i * 0.12}>
                        <div style={{ display: "flex", gap: 24, alignItems: "flex-start", padding: "20px 0" }}>
                            <div style={{
                                width: 54, height: 54, minWidth: 54, borderRadius: "50%",
                                background: COLORS.bgCard, border: `2px solid ${COLORS.lime}`,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontWeight: 800, fontSize: "1.05rem", color: COLORS.lime,
                                fontFamily: "monospace", position: "relative", zIndex: 1,
                            }}>{i + 1}</div>
                            <div>
                                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: COLORS.white, marginBottom: 6 }}>{s.title}</h3>
                                <p style={{ color: COLORS.grey, fontSize: "0.92rem", lineHeight: 1.65, fontWeight: 300 }}>{s.desc}</p>
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}

function CTA() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    return (
        <section id="waitlist" style={{ padding: "80px 24px 100px", textAlign: "center" }}>
            <FadeIn>
                <div style={{
                    maxWidth: 640, margin: "0 auto", padding: "64px 40px",
                    borderRadius: 20, background: COLORS.bgCard,
                    border: `1px solid ${COLORS.border}`, position: "relative",
                    overflow: "hidden",
                }}>
                    <div style={{
                        position: "absolute", top: -1, left: "20%", right: "20%", height: 1,
                        background: `linear-gradient(90deg, transparent, ${COLORS.lime}, transparent)`,
                    }} />

                    <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: -0.5, color: COLORS.white, marginBottom: 12 }}>
                        Ready to track your game?
                    </h2>
                    <p style={{ color: COLORS.grey, fontSize: "1rem", marginBottom: 32, fontWeight: 300 }}>
                        Join the waitlist and be the first to try Chips Story.
                    </p>

                    {submitted ? (
                        <div style={{
                            padding: "14px 28px", borderRadius: 12,
                            background: "rgba(212,232,21,0.08)", border: `1px solid rgba(212,232,21,0.2)`,
                            color: COLORS.lime, fontWeight: 600,
                        }}>
                            You're on the list! We'll be in touch.
                        </div>
                    ) : (
                        <div style={{ display: "flex", gap: 10, maxWidth: 420, margin: "0 auto" }}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                                style={{
                                    flex: 1, padding: "14px 18px", borderRadius: 50,
                                    border: `1px solid ${COLORS.border}`,
                                    background: "rgba(255,255,255,0.03)",
                                    color: COLORS.white, fontSize: "0.95rem", outline: "none",
                                    fontFamily: "inherit",
                                }}
                                onFocus={(e: React.FocusEvent<HTMLInputElement>) => e.target.style.borderColor = COLORS.lime}
                                onBlur={(e: React.FocusEvent<HTMLInputElement>) => e.target.style.borderColor = COLORS.border}
                            />
                            <button
                                onClick={() => { if (email.includes("@")) setSubmitted(true); }}
                                style={{
                                    padding: "14px 28px", borderRadius: 50, border: "none",
                                    background: COLORS.lime,
                                    color: "#0a0c0a", fontWeight: 700, fontSize: "0.95rem",
                                    cursor: "pointer", fontFamily: "inherit",
                                    boxShadow: `0 4px 24px ${COLORS.limeGlow}`,
                                    whiteSpace: "nowrap",
                                }}
                            >Join Waitlist</button>
                        </div>
                    )}
                </div>
            </FadeIn>
        </section>
    );
}

function Footer() {
    return (
        <footer style={{
            padding: "32px 32px", borderTop: `1px solid ${COLORS.border}`,
            display: "flex", justifyContent: "space-between", alignItems: "center",
            fontSize: "0.8rem", color: COLORS.greyDark, flexWrap: "wrap", gap: 16,
        }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: COLORS.lime,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, fontWeight: 800, color: "#0a0c0a",
                }}>CS</div>
                <span style={{ fontWeight: 600, color: COLORS.grey }}>Chips Story</span>
            </div>
            <div style={{ display: "flex", gap: 20 }}>
                {["Privacy", "Terms", "Contact"].map(l => (
                    <a key={l} href="#" style={{ color: COLORS.greyDark, textDecoration: "none" }}>{l}</a>
                ))}
            </div>
        </footer>
    );
}

export default function ChipsStoryLanding() {
    return (
        <div style={{ background: COLORS.bg, color: COLORS.white, minHeight: "100vh", fontFamily: "'Outfit', 'Sora', system-ui, sans-serif", WebkitFontSmoothing: "antialiased" }}>
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
            <Nav />
            <Hero />
            <Features />
            <HowItWorks />
            <CTA />
            <Footer />
        </div>
    );
}
