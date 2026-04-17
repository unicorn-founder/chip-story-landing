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

function useIsMobile() {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);
    return isMobile;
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
    const [menuOpen, setMenuOpen] = useState(false);
    const isMobile = useIsMobile();

    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", h);
        return () => window.removeEventListener("scroll", h);
    }, []);

    return (
        <>
            <nav style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
                padding: isMobile ? "14px 20px" : "16px 32px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                background: scrolled || menuOpen ? "rgba(10,12,10,0.96)" : "transparent",
                backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
                borderBottom: scrolled || menuOpen ? `1px solid ${COLORS.border}` : "1px solid transparent",
                transition: "all 0.3s ease",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                        width: 34, height: 34, borderRadius: "50%",
                        background: COLORS.lime,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 12, fontWeight: 800, color: "#0a0c0a",
                        boxShadow: `0 0 24px ${COLORS.limeGlow}`,
                    }}>CS</div>
                    <span style={{ fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.3px", color: COLORS.white }}>
            Chips Story
          </span>
                </div>

                {isMobile ? (
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        style={{
                            background: "none", border: "none", cursor: "pointer",
                            color: COLORS.white, padding: 4,
                            display: "flex", flexDirection: "column", gap: 5,
                        }}
                    >
                        {[0, 1, 2].map(i => (
                            <span key={i} style={{
                                display: "block", width: 22, height: 2,
                                background: menuOpen && i === 1 ? "transparent" : COLORS.white,
                                borderRadius: 2,
                                transform: menuOpen
                                    ? i === 0 ? "rotate(45deg) translate(5px, 5px)"
                                        : i === 2 ? "rotate(-45deg) translate(5px, -5px)"
                                            : "none"
                                    : "none",
                                transition: "all 0.3s ease",
                            }} />
                        ))}
                    </button>
                ) : (
                    <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
                        <a href="#features" style={{ color: COLORS.greyLight, textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>Features</a>
                        <a href="#how" style={{ color: COLORS.greyLight, textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>How it works</a>
                        <a href="#waitlist" style={{
                            padding: "10px 24px", borderRadius: 50,
                            background: COLORS.lime,
                            color: "#0a0c0a", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none",
                            boxShadow: `0 0 30px ${COLORS.limeGlow}`,
                        }}>Join Waitlist</a>
                    </div>
                )}
            </nav>

            {/* Mobile menu */}
            {isMobile && menuOpen && (
                <div style={{
                    position: "fixed", top: 62, left: 0, right: 0, zIndex: 99,
                    background: "rgba(10,12,10,0.97)",
                    backdropFilter: "blur(20px)",
                    borderBottom: `1px solid ${COLORS.border}`,
                    padding: "20px 24px 28px",
                    display: "flex", flexDirection: "column", gap: 20,
                }}>
                    <a href="#features" onClick={() => setMenuOpen(false)} style={{ color: COLORS.white, textDecoration: "none", fontSize: "1.1rem", fontWeight: 500 }}>Features</a>
                    <a href="#how" onClick={() => setMenuOpen(false)} style={{ color: COLORS.white, textDecoration: "none", fontSize: "1.1rem", fontWeight: 500 }}>How it works</a>
                    <a href="#waitlist" onClick={() => setMenuOpen(false)} style={{
                        padding: "14px 24px", borderRadius: 50, textAlign: "center",
                        background: COLORS.lime, color: "#0a0c0a", fontWeight: 700,
                        fontSize: "1rem", textDecoration: "none",
                    }}>Join Waitlist</a>
                </div>
            )}
        </>
    );
}

function Hero() {
    const isMobile = useIsMobile();

    return (
        <section style={{
            minHeight: "100vh", display: "flex", flexDirection: "column",
            justifyContent: "center", alignItems: "center", textAlign: "center",
            padding: isMobile ? "120px 20px 60px" : "140px 24px 60px",
            position: "relative", overflow: "hidden",
        }}>
            <div style={{
                position: "absolute", top: "-30%", left: "50%", transform: "translateX(-50%)",
                width: isMobile ? 500 : 900, height: isMobile ? 500 : 900, borderRadius: "50%",
                background: `radial-gradient(circle, ${COLORS.limeGlow} 0%, transparent 65%)`,
                pointerEvents: "none",
            }} />

            <FadeIn>
                <div style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    padding: "8px 18px", borderRadius: 50,
                    border: `1px solid rgba(212,232,21,0.25)`,
                    background: "rgba(212,232,21,0.06)",
                    fontSize: "0.8rem", color: COLORS.lime, fontWeight: 500,
                    marginBottom: 28,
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
                    fontSize: isMobile ? "2.6rem" : "clamp(2.8rem, 7vw, 5rem)",
                    fontWeight: 900, lineHeight: 1.05,
                    letterSpacing: isMobile ? -1 : -2,
                    maxWidth: isMobile ? "100%" : 780,
                    color: COLORS.white,
                }}>
                    Track your{" "}
                    <span style={{ color: COLORS.lime }}>poker tournament</span>{" "}
                    journey
                </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
                <p style={{
                    fontSize: isMobile ? "1rem" : "1.15rem",
                    color: COLORS.grey,
                    maxWidth: isMobile ? "100%" : 500,
                    margin: "20px auto 36px", lineHeight: 1.7, fontWeight: 300,
                }}>
                    Snap your chips at every break. Watch your stack evolve across tournaments. Know exactly where you stand.
                </p>
            </FadeIn>

            <FadeIn delay={0.3}>
                <div style={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    gap: 12, width: isMobile ? "100%" : "auto",
                    alignItems: "center",
                }}>
                    <a href="#waitlist" style={{
                        padding: "15px 32px", borderRadius: 50,
                        background: COLORS.lime,
                        color: "#0a0c0a", fontWeight: 700, fontSize: "1rem", textDecoration: "none",
                        boxShadow: `0 4px 30px ${COLORS.limeGlow}`,
                        width: isMobile ? "100%" : "auto",
                        textAlign: "center",
                    }}>Join the Waitlist</a>
                    <a href="#how" style={{
                        padding: "15px 32px", borderRadius: 50,
                        background: "transparent", color: COLORS.white,
                        border: `1px solid ${COLORS.border}`,
                        fontWeight: 600, fontSize: "1rem", textDecoration: "none",
                        width: isMobile ? "100%" : "auto",
                        textAlign: "center",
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
    const isMobile = useIsMobile();
    const w = isMobile ? 220 : 260;
    const h = isMobile ? 440 : 520;

    return (
        <div style={{
            marginTop: 52, width: w, height: h, borderRadius: 36,
            background: COLORS.bgCard, border: `2px solid ${COLORS.border}`,
            padding: 12, position: "relative",
            boxShadow: `0 40px 80px rgba(0,0,0,0.6), 0 0 80px ${COLORS.limeGlow}`,
        }}>
            <div style={{
                width: 90, height: 22, background: COLORS.bg,
                borderRadius: "0 0 12px 12px",
                position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
            }} />
            <div style={{
                width: "100%", height: "100%", background: "#111411",
                borderRadius: 26, overflow: "hidden", display: "flex",
                flexDirection: "column", padding: "36px 14px 14px",
            }}>
        <span style={{ fontSize: "0.55rem", color: COLORS.grey, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
          Tournament Progress
        </span>
                <span style={{ fontSize: "0.9rem", fontWeight: 700, color: COLORS.white, marginTop: 4, marginBottom: 14 }}>
          WSOP Europe — Day 2
        </span>

                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                    <svg viewBox="0 0 230 130" fill="none" style={{ width: "100%", height: 120 }}>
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

                    <div style={{ display: "flex", gap: 4, marginTop: 12, flexWrap: "wrap" }}>
                        {[
                            { color: "#C9A84C", label: "5K × 3" },
                            { color: "#3B8DD4", label: "1K × 12" },
                            { color: "#D44B4B", label: "500 × 8" },
                            { color: "#555", label: "100 × 20" },
                        ].map((c, i) => (
                            <span key={i} style={{
                                display: "inline-flex", alignItems: "center", gap: 4,
                                padding: "3px 7px", borderRadius: 16,
                                background: `${c.color}18`, fontSize: "0.5rem",
                                fontWeight: 600, color: c.color, fontFamily: "monospace",
                            }}>
                <ChipIcon color={c.color} size={10} />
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
    const isMobile = useIsMobile();
    const features = [
        { icon: "📸", title: "Snap at every break", desc: "Take a quick photo of your chip stack during tournament breaks. Enter your counts in seconds." },
        { icon: "📈", title: "Visual progression", desc: "Watch your stack size evolve across rounds and tournaments with clear, beautiful graphs." },
        { icon: "🤖", title: "AI chip counting", desc: "Coming soon — our AI will count your chips from the photo automatically. No manual entry needed." },
        { icon: "🏆", title: "Tournament history", desc: "See your performance across every tournament. Spot trends and patterns in your game." },
        { icon: "⚡", title: "Works offline", desc: "No internet at the casino? No problem. Chips Story works fully offline and syncs later." },
        { icon: "🎯", title: "Any chip set", desc: "Works with every casino's chips. Map denomination to color once per tournament and go." },
    ];

    return (
        <section id="features" style={{ padding: isMobile ? "64px 20px" : "100px 24px", maxWidth: 1080, margin: "0 auto" }}>
            <FadeIn>
                <p style={{ fontSize: "0.8rem", color: COLORS.lime, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3, textAlign: "center", marginBottom: 14 }}>
                    Features
                </p>
                <h2 style={{ fontSize: isMobile ? "1.8rem" : "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, textAlign: "center", letterSpacing: -1, color: COLORS.white, marginBottom: isMobile ? 36 : 56 }}>
                    Everything you need to track your game
                </h2>
            </FadeIn>

            <div style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(300px, 1fr))",
                gap: 12,
            }}>
                {features.map((f, i) => (
                    <FadeIn key={i} delay={isMobile ? 0 : i * 0.08}>
                        <div style={{
                            background: COLORS.bgCard, border: `1px solid ${COLORS.border}`,
                            borderRadius: 14, padding: isMobile ? "24px 20px" : "32px 24px",
                            height: "100%",
                        }}>
                            <div style={{
                                width: 40, height: 40, borderRadius: 10,
                                background: COLORS.limeGlow,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontSize: "1.2rem", marginBottom: 14,
                            }}>{f.icon}</div>
                            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: COLORS.white, marginBottom: 6 }}>{f.title}</h3>
                            <p style={{ fontSize: "0.875rem", color: COLORS.grey, lineHeight: 1.65, fontWeight: 300 }}>{f.desc}</p>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}

function HowItWorks() {
    const isMobile = useIsMobile();
    const steps = [
        { title: "Set up your tournament", desc: "Enter the tournament name and map each chip color to its denomination. Takes 30 seconds — once per event." },
        { title: "Snap your stack at every break", desc: "Photograph your chips and enter the count per denomination. Quick, simple, done before the coffee's ready." },
        { title: "Track your journey", desc: "Watch your stack progression graph update in real time. See how you're performing across rounds and tournaments." },
    ];

    return (
        <section id="how" style={{ padding: isMobile ? "64px 20px" : "100px 24px", maxWidth: 700, margin: "0 auto" }}>
            <FadeIn>
                <p style={{ fontSize: "0.8rem", color: COLORS.lime, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3, textAlign: "center", marginBottom: 14 }}>
                    How it works
                </p>
                <h2 style={{ fontSize: isMobile ? "1.8rem" : "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, textAlign: "center", letterSpacing: -1, color: COLORS.white, marginBottom: isMobile ? 36 : 56 }}>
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
                        <div style={{ display: "flex", gap: isMobile ? 18 : 24, alignItems: "flex-start", padding: "18px 0" }}>
                            <div style={{
                                width: 54, height: 54, minWidth: 54, borderRadius: "50%",
                                background: COLORS.bgCard, border: `2px solid ${COLORS.lime}`,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontWeight: 800, fontSize: "1.05rem", color: COLORS.lime,
                                fontFamily: "monospace", position: "relative", zIndex: 1,
                            }}>{i + 1}</div>
                            <div style={{ paddingTop: 4 }}>
                                <h3 style={{ fontSize: isMobile ? "1rem" : "1.1rem", fontWeight: 700, color: COLORS.white, marginBottom: 6 }}>{s.title}</h3>
                                <p style={{ color: COLORS.grey, fontSize: "0.9rem", lineHeight: 1.65, fontWeight: 300 }}>{s.desc}</p>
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
    const isMobile = useIsMobile();

    return (
        <section id="waitlist" style={{ padding: isMobile ? "48px 20px 80px" : "80px 24px 100px", textAlign: "center" }}>
            <FadeIn>
                <div style={{
                    maxWidth: 640, margin: "0 auto",
                    padding: isMobile ? "40px 24px" : "64px 40px",
                    borderRadius: 20, background: COLORS.bgCard,
                    border: `1px solid ${COLORS.border}`, position: "relative",
                    overflow: "hidden",
                }}>
                    <div style={{
                        position: "absolute", top: -1, left: "20%", right: "20%", height: 1,
                        background: `linear-gradient(90deg, transparent, ${COLORS.lime}, transparent)`,
                    }} />

                    <h2 style={{ fontSize: isMobile ? "1.6rem" : "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: -0.5, color: COLORS.white, marginBottom: 10 }}>
                        Ready to track your game?
                    </h2>
                    <p style={{ color: COLORS.grey, fontSize: "0.95rem", marginBottom: 28, fontWeight: 300 }}>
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
                        <div style={{
                            display: "flex",
                            flexDirection: isMobile ? "column" : "row",
                            gap: 10, maxWidth: 420, margin: "0 auto",
                        }}>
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
                                    fontFamily: "inherit", width: "100%",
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
                                    whiteSpace: "nowrap", width: isMobile ? "100%" : "auto",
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
    const isMobile = useIsMobile();
    return (
        <footer style={{
            padding: isMobile ? "24px 20px" : "32px 32px",
            borderTop: `1px solid ${COLORS.border}`,
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between", alignItems: "center",
            fontSize: "0.8rem", color: COLORS.greyDark,
            gap: 16, textAlign: isMobile ? "center" : "left",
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
