import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  Copy,
  Gift,
  Heart,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Send,
  User2,
  X,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 42 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeSoft = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const slideMask = {
  hidden: { opacity: 0, scale: 0.98, y: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

const navItems = [
  { label: "Hero", id: "hero" },
  { label: "Pasangan", id: "couple" },
  { label: "Acara", id: "events" },
  { label: "Cerita", id: "story" },
  { label: "Galeri", id: "gallery" },
  { label: "RSVP", id: "rsvp" },
  { label: "Hadiah", id: "gift" },
];

const storyItems = [
  {
    year: "2019",
    title: "Pertemuan Pertama",
    text: "Di tengah ritme hari yang biasa, kami dipertemukan lewat momen sederhana yang perlahan tumbuh menjadi cerita yang berarti.",
  },
  {
    year: "2021",
    title: "Menjadi Rumah",
    text: "Percakapan panjang, tawa kecil, dan saling menguatkan membuat kami percaya bahwa cinta terbaik adalah yang terasa tenang.",
  },
  {
    year: "2024",
    title: "Memilih Selamanya",
    text: "Dengan keyakinan yang sama, kami memutuskan untuk melangkah ke babak baru dan merayakan hari istimewa bersama orang-orang tercinta.",
  },
];

const galleryItems = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
];

function BranchDecoration({ className = "", flip = false }) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 400 400"
        className={`h-full w-full ${flip ? "-scale-x-100" : ""}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M48 338C124 262 152 214 178 152C200 98 246 64 338 46"
          stroke="#111111"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.26"
        />
        <path
          d="M176 152C154 144 138 130 128 112"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.18"
        />
        <path
          d="M188 134C210 124 228 104 234 78"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
        />
        <path
          d="M152 196C126 188 102 170 88 150"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
        />
        <path
          d="M206 174C228 164 250 144 264 120"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.18"
        />
        <path
          d="M132 244C110 236 82 220 62 200"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.14"
        />
        <path
          d="M232 218C258 204 286 176 306 146"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.16"
        />
        <path
          d="M108 284C90 278 68 266 54 252"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.12"
        />
        <path
          d="M258 262C280 248 312 218 334 190"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.14"
        />
        <circle cx="128" cy="112" r="3" fill="#111111" opacity="0.08" />
        <circle cx="234" cy="78" r="3" fill="#111111" opacity="0.08" />
        <circle cx="88" cy="150" r="2.8" fill="#111111" opacity="0.08" />
        <circle cx="264" cy="120" r="2.8" fill="#111111" opacity="0.08" />
        <circle cx="62" cy="200" r="2.8" fill="#111111" opacity="0.08" />
        <circle cx="306" cy="146" r="2.8" fill="#111111" opacity="0.08" />
      </svg>
    </div>
  );
}

function SectionTitle({ overline, title, description, align = "center" }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={`mx-auto mb-14 max-w-3xl ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      <div className="mb-4 inline-flex items-center gap-3">
        <span className="h-px w-12 bg-[#111111]/20" />
        <p className="text-[10px] uppercase tracking-[0.45em] text-[#111111]/55">
          {overline}
        </p>
        <span className="h-px w-12 bg-[#111111]/20" />
      </div>
      <h2 className="font-serif text-3xl leading-tight text-[#111111] md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#111111]/62 md:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}

function DetailCard({ icon: Icon, title, lines }) {
  return (
    <motion.div
      variants={fadeSoft}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group relative overflow-hidden rounded-[28px] border border-[#111111]/10 bg-[#F7F4EF] p-7 shadow-[0_16px_50px_rgba(17,17,17,0.06)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.8),_transparent_55%)]" />
      <div className="relative">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#111111]/10 bg-[#FFFFFF]/70 text-[#111111]">
          <Icon size={18} />
        </div>
        <h3 className="font-serif text-2xl text-[#111111]">{title}</h3>
        <div className="mt-4 space-y-2">
          {lines.map((line, index) => (
            <p key={index} className="text-sm leading-7 text-[#111111]/68">
              {line}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function InvTailMonochrome() {
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState("");

  const guestName = useMemo(() => {
    if (typeof window === "undefined") return "Tamu Undangan";
    const params = new URLSearchParams(window.location.search);
    return params.get("to") || "Tamu Undangan";
  }, []);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(""), 1800);
    } catch (error) {
      console.error(error);
    }
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F3F0EA] text-[#111111] selection:bg-[#111111] selection:text-[#F7F4EF]">
      {/* Texture + ambient */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.18]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.9),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(17,17,17,0.05),_transparent_35%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,_rgba(255,255,255,0.16),_rgba(255,255,255,0.04))]" />
      </div>

      {/* Cover Screen - beda dari hero */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="cover"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
            }}
            className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-[#F1EEE8]"
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: 1 }}
              exit={{
                scale: 1.04,
                transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
              }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(255,255,255,0.92)_0%,_rgba(243,240,234,0.96)_45%,_rgba(232,228,220,0.92)_100%)]" />
              <div className="absolute inset-0 opacity-[0.55]">
                <BranchDecoration className="absolute -left-16 -top-14 h-[340px] w-[340px] blur-[0.2px]" />
                <BranchDecoration className="absolute -bottom-10 -right-10 h-[360px] w-[360px] opacity-70" flip />
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(17,17,17,0.03)_100%)]" />
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 text-center"
            >
              <motion.p
                variants={fadeSoft}
                className="mb-5 text-[11px] uppercase tracking-[0.55em] text-[#111111]/50"
              >
                Wedding Invitation
              </motion.p>

              <motion.div
                variants={slideMask}
                className="mb-8 w-full max-w-[760px] rounded-[36px] border border-[#111111]/10 bg-[#FFFFFF]/55 px-6 py-12 shadow-[0_25px_80px_rgba(17,17,17,0.08)] backdrop-blur-[6px] md:px-12 md:py-16"
              >
                <motion.p
                  variants={fadeSoft}
                  className="mb-4 text-sm tracking-[0.18em] text-[#111111]/50"
                >
                  Kepada Yth.
                </motion.p>

                <motion.h2
                  variants={fadeUp}
                  className="font-serif text-3xl leading-tight text-[#111111] md:text-5xl"
                >
                  {guestName}
                </motion.h2>

                <motion.div
                  variants={fadeSoft}
                  className="mx-auto mt-8 h-px w-28 bg-[#111111]/14"
                />

                <motion.p
                  variants={fadeSoft}
                  className="mx-auto mt-8 max-w-xl text-sm leading-7 text-[#111111]/62 md:text-base"
                >
                  Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir
                  dan menjadi bagian dari hari istimewa kami.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="mt-10 flex flex-col items-center gap-4"
                >
                  <p className="font-serif text-3xl text-[#111111] md:text-4xl">
                    Arka & Nala
                  </p>

                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="group inline-flex items-center gap-3 rounded-full border border-[#111111] bg-[#111111] px-8 py-3 text-sm tracking-[0.2em] text-[#F7F4EF] uppercase transition-all duration-500 hover:bg-[#1C1C1C] hover:shadow-[0_18px_40px_rgba(17,17,17,0.22)]"
                  >
                    <span>Buka Undangan</span>
                    <Heart
                      size={15}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </button>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Nav */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed left-0 right-0 top-0 z-50 ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <div className="rounded-full border border-[#111111]/10 bg-[#FFFFFF]/62 px-5 py-3 backdrop-blur-[10px] shadow-[0_12px_30px_rgba(17,17,17,0.06)]">
            <p className="font-serif text-lg text-[#111111]">Arka & Nala</p>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-[#111111]/10 bg-[#FFFFFF]/62 px-3 py-2 backdrop-blur-[10px] md:flex shadow-[0_12px_30px_rgba(17,17,17,0.06)]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] text-[#111111]/62 transition-all duration-300 hover:bg-[#111111] hover:text-[#F7F4EF]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#111111]/10 bg-[#FFFFFF]/62 text-[#111111] backdrop-blur-[10px] shadow-[0_12px_30px_rgba(17,17,17,0.06)] md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="mx-4 rounded-[28px] border border-[#111111]/10 bg-[#FFFFFF]/90 p-4 shadow-[0_18px_45px_rgba(17,17,17,0.08)] backdrop-blur-[12px] md:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToId(item.id)}
                    className="rounded-2xl border border-[#111111]/8 bg-[#F7F4EF] px-4 py-3 text-xs uppercase tracking-[0.22em] text-[#111111]/70 transition-all duration-300 hover:bg-[#111111] hover:text-[#F7F4EF]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className="relative z-10">
        {/* Hero - beda dari cover */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28 md:px-10 lg:px-16"
        >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,_#F3F0EA_0%,_#EEE9E1_100%)]" />
            <div className="absolute left-[5%] top-[18%] h-[320px] w-[320px] rounded-full bg-[#FFFFFF] opacity-50 blur-[100px]" />
            <div className="absolute bottom-[8%] right-[8%] h-[260px] w-[260px] rounded-full bg-[#111111]/[0.05] blur-[100px]" />
            <BranchDecoration className="absolute -left-10 top-24 h-[360px] w-[360px] opacity-70" />
            <BranchDecoration className="absolute bottom-0 right-0 h-[340px] w-[340px] opacity-60" flip />
          </div>

          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={isOpen ? "visible" : "hidden"}
              className="relative"
            >
              <motion.p
                variants={fadeSoft}
                className="mb-6 text-[11px] uppercase tracking-[0.55em] text-[#111111]/50"
              >
                A Celebration of Love
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="font-serif text-5xl leading-[0.95] text-[#111111] md:text-7xl xl:text-[7.2rem]"
              >
                Arka
                <span className="mx-3 inline-block align-middle text-[#111111]/35">
                  &
                </span>
                Nala
              </motion.h1>

              <motion.div
                variants={fadeSoft}
                className="mt-8 flex items-center gap-4"
              >
                <span className="h-px w-16 bg-[#111111]/18" />
                <p className="text-[11px] uppercase tracking-[0.45em] text-[#111111]/48">
                  14 September 2026
                </p>
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="mt-8 max-w-xl text-base leading-8 text-[#111111]/65 md:text-lg"
              >
                Dengan penuh sukacita, kami mengundang Anda untuk menyaksikan
                awal perjalanan baru kami dalam suasana yang hangat, intim, dan
                penuh makna.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-wrap gap-4"
              >
                <button
                  onClick={() => scrollToId("events")}
                  className="rounded-full border border-[#111111] bg-[#111111] px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#F7F4EF] transition-all duration-500 hover:-translate-y-1 hover:bg-[#1C1C1C] hover:shadow-[0_18px_40px_rgba(17,17,17,0.20)]"
                >
                  Lihat Detail Acara
                </button>
                <button
                  onClick={() => scrollToId("rsvp")}
                  className="rounded-full border border-[#111111]/16 bg-[#FFFFFF]/55 px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#111111] transition-all duration-500 hover:-translate-y-1 hover:bg-[#FFFFFF] hover:shadow-[0_16px_35px_rgba(17,17,17,0.10)]"
                >
                  Konfirmasi Kehadiran
                </button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.98 }}
              animate={
                isOpen
                  ? {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 1.1,
                        delay: 0.18,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }
                  : {}
              }
              className="relative mx-auto w-full max-w-[560px]"
            >
              <div className="absolute -inset-6 rounded-[40px] border border-[#111111]/8" />
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[34px] border border-[#111111]/10 bg-[#F7F4EF] p-4 shadow-[0_30px_90px_rgba(17,17,17,0.10)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-[#EAE5DD]">
                  <img
                    src="https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1400&q=80"
                    alt="Couple Hero"
                    className="h-full w-full object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,_rgba(17,17,17,0.20),_transparent_48%,_rgba(255,255,255,0.08))]" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="inline-flex items-center gap-3 rounded-full border border-[#FFFFFF]/30 bg-[#111111]/28 px-4 py-2 backdrop-blur-[8px]">
                      <Heart size={14} className="text-[#F7F4EF]" />
                      <p className="text-[11px] uppercase tracking-[0.3em] text-[#F7F4EF]">
                        Quiet Elegance
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Intro */}
        <section className="relative px-6 py-24 md:px-10 lg:px-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="mx-auto max-w-4xl text-center"
          >
            <p className="text-[11px] uppercase tracking-[0.5em] text-[#111111]/46">
              Invitation Note
            </p>
            <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-tight text-[#111111] md:text-5xl">
              Dalam keheningan yang indah, kami menemukan rumah satu sama lain.
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#111111]/62 md:text-base">
              Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan
              hadir dan memberikan doa restu pada momen yang akan selalu kami
              kenang sepanjang hidup.
            </p>
          </motion.div>
        </section>

        {/* Couple */}
        <section
          id="couple"
          className="relative overflow-hidden px-6 py-24 md:px-10 lg:px-16"
        >
          <BranchDecoration className="absolute left-0 top-10 h-[280px] w-[280px] opacity-50" />
          <BranchDecoration
            className="absolute bottom-10 right-0 h-[280px] w-[280px] opacity-45"
            flip
          />

          <div className="mx-auto max-w-7xl">
            <SectionTitle
              overline="The Couple"
              title="Dua pribadi, satu arah perjalanan."
              description="Dengan penuh syukur, kami mempersembahkan hari ini sebagai awal dari komitmen yang kami pilih dengan sepenuh hati."
            />

            <div className="grid gap-8 lg:grid-cols-2">
              <motion.div
                variants={fadeSoft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -8 }}
                className="group rounded-[32px] border border-[#111111]/10 bg-[#F7F4EF] p-5 shadow-[0_20px_60px_rgba(17,17,17,0.06)]"
              >
                <div className="overflow-hidden rounded-[26px]">
                  <img
                    src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80"
                    alt="Mempelai pria"
                    className="aspect-[4/4.8] w-full object-cover grayscale transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-3 pb-3 pt-7">
                  <p className="text-[10px] uppercase tracking-[0.42em] text-[#111111]/44">
                    Groom
                  </p>
                  <h3 className="mt-3 font-serif text-4xl text-[#111111]">
                    Arka Mahendra
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#111111]/62">
                    Putra pertama dari
                    <br />
                    Bapak Surya Mahendra & Ibu Ratna Wisesa
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#111111]/58">
                    <Instagram size={15} />
                    <span>@arkamahendra</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={fadeSoft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -8 }}
                className="group rounded-[32px] border border-[#111111]/10 bg-[#F7F4EF] p-5 shadow-[0_20px_60px_rgba(17,17,17,0.06)]"
              >
                <div className="overflow-hidden rounded-[26px]">
                  <img
                    src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1200&q=80"
                    alt="Mempelai wanita"
                    className="aspect-[4/4.8] w-full object-cover grayscale transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-3 pb-3 pt-7">
                  <p className="text-[10px] uppercase tracking-[0.42em] text-[#111111]/44">
                    Bride
                  </p>
                  <h3 className="mt-3 font-serif text-4xl text-[#111111]">
                    Nala Ayudita
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#111111]/62">
                    Putri kedua dari
                    <br />
                    Bapak Aditya Pranawa & Ibu Sekar Larasati
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#111111]/58">
                    <Instagram size={15} />
                    <span>@nalaayudita</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Quote */}
        <section className="relative px-6 py-24 md:px-10 lg:px-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="mx-auto max-w-5xl rounded-[36px] border border-[#111111]/10 bg-[#F7F4EF]/80 px-6 py-14 text-center shadow-[0_24px_70px_rgba(17,17,17,0.05)] backdrop-blur-[4px] md:px-14 md:py-20"
          >
            <p className="text-[11px] uppercase tracking-[0.5em] text-[#111111]/42">
              A Quiet Promise
            </p>
            <h3 className="mx-auto mt-8 max-w-4xl font-serif text-3xl leading-[1.4] text-[#111111] md:text-5xl">
              “Cinta yang baik bukan yang paling gaduh, melainkan yang paling
              mampu membuat hati merasa pulang.”
            </h3>
            <div className="mx-auto mt-8 h-px w-24 bg-[#111111]/14" />
          </motion.div>
        </section>

        {/* Events */}
        <section
          id="events"
          className="relative overflow-hidden px-6 py-24 md:px-10 lg:px-16"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.2),_rgba(17,17,17,0.015))]" />
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              overline="Wedding Day"
              title="Simpan tanggalnya."
              description="Kami berharap dapat merayakan kebahagiaan ini bersama Anda dalam dua momen penuh makna."
            />

            <div className="grid gap-8 lg:grid-cols-2">
              <DetailCard
                icon={Heart}
                title="Akad Nikah"
                lines={[
                  "Senin, 14 September 2026",
                  "08.00 WIB – selesai",
                  "The Hall Senayan",
                  "Jl. Asia Afrika No. 8, Jakarta",
                ]}
              />
              <DetailCard
                icon={CalendarDays}
                title="Resepsi"
                lines={[
                  "Senin, 14 September 2026",
                  "18.30 WIB – 21.00 WIB",
                  "Glass House Ballroom",
                  "Jl. Tulip Raya No. 17, Jakarta",
                ]}
              />
            </div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="mt-12 grid gap-6 md:grid-cols-3"
            >
              {[
                {
                  icon: CalendarDays,
                  label: "Tanggal",
                  value: "14 September 2026",
                },
                {
                  icon: Clock3,
                  label: "Waktu",
                  value: "08.00 WIB & 18.30 WIB",
                },
                {
                  icon: MapPin,
                  label: "Lokasi",
                  value: "Jakarta, Indonesia",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    variants={fadeSoft}
                    whileHover={{ y: -4 }}
                    className="rounded-[26px] border border-[#111111]/10 bg-[#FFFFFF]/55 p-6 shadow-[0_16px_45px_rgba(17,17,17,0.05)]"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/10 bg-[#F7F4EF]">
                      <Icon size={18} className="text-[#111111]" />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.35em] text-[#111111]/44">
                      {item.label}
                    </p>
                    <p className="mt-3 font-serif text-2xl text-[#111111]">
                      {item.value}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              className="mt-12 flex flex-wrap justify-center gap-4"
            >
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#111111] bg-[#111111] px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#F7F4EF] transition-all duration-500 hover:-translate-y-1 hover:bg-[#1B1B1B] hover:shadow-[0_18px_40px_rgba(17,17,17,0.2)]"
              >
                Buka Maps
              </a>
              <button className="rounded-full border border-[#111111]/14 bg-[#FFFFFF]/65 px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#111111] transition-all duration-500 hover:-translate-y-1 hover:bg-[#FFFFFF] hover:shadow-[0_16px_35px_rgba(17,17,17,0.08)]">
                Simpan ke Kalender
              </button>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section
          id="story"
          className="relative px-6 py-24 md:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              overline="Our Journey"
              title="Cerita yang tumbuh perlahan."
              description="Bukan perjalanan yang tergesa, melainkan langkah-langkah kecil yang saling menemukan arti."
            />

            <div className="mx-auto max-w-5xl">
              {storyItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.85, delay: index * 0.08 }}
                  className="grid gap-6 border-t border-[#111111]/10 py-10 md:grid-cols-[140px_1fr]"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.35em] text-[#111111]/42">
                      {item.year}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-8 text-[#111111]/62 md:text-base">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section
          id="gallery"
          className="relative overflow-hidden px-6 py-24 md:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              overline="Gallery"
              title="Fragmen yang kami simpan."
              description="Sekumpulan momen yang sederhana, jujur, dan penuh rasa syukur."
            />

            <div className="grid auto-rows-[220px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {galleryItems.map((src, index) => {
                const largeClass =
                  index === 0
                    ? "lg:col-span-2 lg:row-span-2"
                    : index === 3
                    ? "lg:col-span-2"
                    : "";
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.16 }}
                    transition={{ duration: 0.8, delay: index * 0.06 }}
                    whileHover={{ y: -6 }}
                    className={`group relative overflow-hidden rounded-[28px] border border-[#111111]/10 bg-[#EAE5DD] shadow-[0_16px_45px_rgba(17,17,17,0.06)] ${largeClass}`}
                  >
                    <img
                      src={src}
                      alt={`Gallery ${index + 1}`}
                      className="h-full w-full object-cover grayscale transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,_rgba(17,17,17,0.16),_transparent_50%,_rgba(255,255,255,0.08))]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* RSVP */}
        <section
          id="rsvp"
          className="relative px-6 py-24 md:px-10 lg:px-16"
        >
          <div className="mx-auto max-w-6xl rounded-[40px] border border-[#111111]/10 bg-[#F7F4EF]/90 p-6 shadow-[0_30px_80px_rgba(17,17,17,0.05)] backdrop-blur-[8px] md:p-10 lg:p-14">
            <SectionTitle
              overline="RSVP"
              title="Konfirmasi kehadiran Anda."
              description="Kehadiran dan doa restu Anda akan menjadi kebahagiaan yang sangat berarti bagi kami."
            />

            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div
                variants={fadeSoft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-[30px] border border-[#111111]/10 bg-[#FFFFFF]/60 p-7"
              >
                <p className="text-[10px] uppercase tracking-[0.38em] text-[#111111]/44">
                  Contact Person
                </p>
                <h3 className="mt-4 font-serif text-3xl text-[#111111]">
                  Kami menantikan kehadiran Anda.
                </h3>
                <p className="mt-5 text-sm leading-8 text-[#111111]/62">
                  Jika ada pertanyaan terkait acara, silakan hubungi kami melalui
                  kontak di bawah ini.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-4 rounded-2xl border border-[#111111]/8 bg-[#F7F4EF] p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/10 bg-[#FFFFFF]">
                      <Phone size={17} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-[#111111]/40">
                        WhatsApp
                      </p>
                      <p className="mt-1 text-sm text-[#111111]/70">
                        +62 812-3456-7890
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-[#111111]/8 bg-[#F7F4EF] p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/10 bg-[#FFFFFF]">
                      <Instagram size={17} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-[#111111]/40">
                        Instagram
                      </p>
                      <p className="mt-1 text-sm text-[#111111]/70">
                        @arkaandnala.wedding
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.form
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="grid gap-5"
              >
                <motion.div variants={fadeSoft}>
                  <label className="mb-3 block text-[10px] uppercase tracking-[0.35em] text-[#111111]/46">
                    Nama
                  </label>
                  <div className="flex items-center gap-3 rounded-[22px] border border-[#111111]/10 bg-[#FFFFFF]/72 px-5 py-4">
                    <User2 size={17} className="text-[#111111]/46" />
                    <input
                      type="text"
                      placeholder="Tulis nama Anda"
                      className="w-full bg-transparent text-sm text-[#111111] outline-none placeholder:text-[#111111]/35"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeSoft}>
                  <label className="mb-3 block text-[10px] uppercase tracking-[0.35em] text-[#111111]/46">
                    Kehadiran
                  </label>
                  <div className="grid gap-3 md:grid-cols-3">
                    {["Hadir", "Masih Diusahakan", "Tidak Hadir"].map((item) => (
                      <label
                        key={item}
                        className="cursor-pointer rounded-[20px] border border-[#111111]/10 bg-[#FFFFFF]/72 px-5 py-4 text-sm text-[#111111]/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#111111]/20 hover:bg-[#FFFFFF]"
                      >
                        <input
                          type="radio"
                          name="attendance"
                          className="mr-3 accent-[#111111]"
                        />
                        {item}
                      </label>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={fadeSoft}>
                  <label className="mb-3 block text-[10px] uppercase tracking-[0.35em] text-[#111111]/46">
                    Jumlah Tamu
                  </label>
                  <div className="flex items-center gap-3 rounded-[22px] border border-[#111111]/10 bg-[#FFFFFF]/72 px-5 py-4">
                    <UsersIcon />
                    <input
                      type="number"
                      placeholder="Contoh: 2"
                      className="w-full bg-transparent text-sm text-[#111111] outline-none placeholder:text-[#111111]/35"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeSoft}>
                  <label className="mb-3 block text-[10px] uppercase tracking-[0.35em] text-[#111111]/46">
                    Ucapan & Doa
                  </label>
                  <div className="rounded-[22px] border border-[#111111]/10 bg-[#FFFFFF]/72 px-5 py-4">
                    <textarea
                      rows={5}
                      placeholder="Tulis pesan terbaik Anda..."
                      className="w-full resize-none bg-transparent text-sm text-[#111111] outline-none placeholder:text-[#111111]/35"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeSoft}>
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#111111] bg-[#111111] px-8 py-4 text-xs uppercase tracking-[0.26em] text-[#F7F4EF] transition-all duration-500 hover:-translate-y-1 hover:bg-[#1B1B1B] hover:shadow-[0_18px_40px_rgba(17,17,17,0.2)]"
                  >
                    <span>Kirim RSVP</span>
                    <Send
                      size={16}
                      className="transition-transform duration-500 group-hover:translate-x-1"
                    />
                  </button>
                </motion.div>
              </motion.form>
            </div>
          </div>
        </section>

        {/* Gift */}
        <section
          id="gift"
          className="relative overflow-hidden px-6 py-24 md:px-10 lg:px-16"
        >
          <BranchDecoration className="absolute left-0 top-8 h-[260px] w-[260px] opacity-40" />
          <BranchDecoration
            className="absolute bottom-0 right-0 h-[260px] w-[260px] opacity-40"
            flip
          />

          <div className="mx-auto max-w-7xl">
            <SectionTitle
              overline="Wedding Gift"
              title="Tanda kasih untuk hari bahagia."
              description="Doa restu Anda adalah hadiah terindah. Namun bila berkenan memberikan tanda kasih, Anda dapat menggunakan informasi berikut."
            />

            <div className="grid gap-8 lg:grid-cols-2">
              {[
                {
                  label: "Bank BCA",
                  name: "Arka Mahendra",
                  number: "1234567890",
                },
                {
                  label: "Bank Mandiri",
                  name: "Nala Ayudita",
                  number: "9876543210",
                },
              ].map((item, index) => {
                const key = `${item.label}-${item.number}`;
                return (
                  <motion.div
                    key={index}
                    variants={fadeSoft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    whileHover={{ y: -6 }}
                    className="rounded-[32px] border border-[#111111]/10 bg-[#F7F4EF] p-7 shadow-[0_20px_60px_rgba(17,17,17,0.05)]"
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#111111]/10 bg-[#FFFFFF]/80">
                      <Gift size={18} className="text-[#111111]" />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.38em] text-[#111111]/42">
                      {item.label}
                    </p>
                    <h3 className="mt-4 font-serif text-3xl text-[#111111]">
                      {item.number}
                    </h3>
                    <p className="mt-3 text-sm text-[#111111]/62">
                      a.n. {item.name}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.number, key)}
                      className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#111111]/12 bg-[#FFFFFF]/70 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#111111] transition-all duration-300 hover:bg-[#111111] hover:text-[#F7F4EF]"
                    >
                      <Copy size={15} />
                      {copied === key ? "Tersalin" : "Salin Nomor"}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative px-6 pb-16 pt-28 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9 }}
            className="mx-auto max-w-5xl text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.45em] text-[#111111]/42">
              Thank You
            </p>
            <h3 className="mt-6 font-serif text-4xl text-[#111111] md:text-6xl">
              Arka & Nala
            </h3>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#111111]/60 md:text-base">
              Terima kasih atas waktu, perhatian, dan doa restu yang Anda berikan.
              Sampai jumpa di hari bahagia kami.
            </p>

            <div className="mx-auto mt-10 h-px w-24 bg-[#111111]/14" />
            <p className="mt-8 text-[11px] uppercase tracking-[0.35em] text-[#111111]/38">
              Made with love in monochrome
            </p>
          </motion.div>
        </footer>
      </main>
    </div>
  );
}

function UsersIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      className="text-[#111111]/46"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 21V19C16 17.8954 15.1046 17 14 17H6C4.89543 17 4 17.8954 4 19V21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 13C12.2091 13 14 11.2091 14 9C14 6.79086 12.2091 5 10 5C7.79086 5 6 6.79086 6 9C6 11.2091 7.79086 13 10 13Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 21V19C19.9993 18.0778 19.3626 17.2776 18.47 17.07"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 5.13C15.8938 5.33831 16.5328 6.13953 16.5328 7.065C16.5328 7.99047 15.8938 8.79169 15 9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
