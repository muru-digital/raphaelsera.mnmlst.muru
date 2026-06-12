// Invitation.jsx
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { GiLoveHowl } from "react-icons/gi";
import { BiDiamond } from "react-icons/bi";

// ─── DATA (Anda bisa mengganti data di sini) ──────────────────────────────────
const DATA = {
  groom: { name: "Raphael", fullName: "Raphael Aldino Prasetyo", initial: "R", parents: "Bapak Drs. Agus Prasetyo & Ibu Hj. Siti Rahmawati", instagram: "@raphael.aldino" },
  bride: { name: "Seraphina", fullName: "Seraphina Laila Kirana", initial: "S", parents: "Bapak H. Kirana Wijaya & Ibu dr. Dewi Kusuma", instagram: "@seraphina.laila" },
  akadDate: "Sabtu, 14 Juni 2025",
  akadTime: "08:00 – 10:00 WIB",
  resepsiDate: "Sabtu, 14 Juni 2025",
  resepsiTime: "11:00 – 17:00 WIB",
  venue: "The Grand Ballroom, Hotel Majapahit",
  address: "Jl. Tunjungan No.65, Surabaya, Jawa Timur",
  mapsUrl: "https://maps.google.com",
  weddingDate: new Date("2025-06-14T08:00:00"),
  bankAccounts: [
    { bank: "BCA", name: "Raphael Aldino P.", number: "1234 5678 90" },
    { bank: "Mandiri", name: "Seraphina L. Kirana", number: "0987 6543 21" },
  ],
};

// ─── HOOKS (Tetap sama seperti contoh Anda) ───────────────────────────────────
function useCountdown(target) {
  const calc = () => {
    const d = target - Date.now();
    if (d <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return { days: Math.floor(d / 86400000), hours: Math.floor((d % 86400000) / 3600000), minutes: Math.floor((d % 3600000) / 60000), seconds: Math.floor((d % 60000) / 1000) };
  };
  const [t, setT] = useState(calc);
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id); }, []);
  return t;
}

function useCopied() {
  const [copied, setCopied] = useState(null);
  const copy = (text, id) => { navigator.clipboard.writeText(text).catch(() => {}); setCopied(id); setTimeout(() => setCopied(null), 2000); };
  return [copied, copy];
}

// ─── COMPONENTS ────────────────────────────────────────────────────────────────
// Komponen animasi untuk kemunculan saat di-scroll
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Cover - Kesederhanaan yang dramatis dengan bentuk geometris berani
function Cover({ onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="min-h-dvh flex items-center justify-center relative overflow-hidden px-4 text-center bg-[#F8F8F8]"
    >
      {/* Elemen Geometris Background */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-0 w-1/2 h-px bg-[#D4D4D4]"></div>
        <div className="absolute bottom-1/4 right-0 w-1/2 h-px bg-[#D4D4D4]"></div>
        <div className="absolute top-20 right-20 w-32 h-32 border border-[#D4D4D4] rotate-45"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border border-[#D4D4D4] rotate-12"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative z-10 max-w-lg w-full"
      >
        <div className="mb-6">
          <div className="w-12 h-px bg-[#333333] mx-auto mb-2"></div>
          <div className="w-6 h-px bg-[#333333] mx-auto"></div>
        </div>
        <p className="text-[10px] tracking-[0.3em] text-[#666666] mb-8">Undangan Pernikahan</p>
        <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-[#1A1A1A]">
          {DATA.groom.name}
        </h1>
        <p className="text-2xl font-thin text-[#666666] my-2">and</p>
        <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-[#1A1A1A]">
          {DATA.bride.name}
        </h1>
        <div className="my-8">
          <div className="w-12 h-px bg-[#333333] mx-auto"></div>
        </div>
        <p className="text-[12px] text-[#666666] mb-8">Kepada Yth. Bpk/Ibu/Saudara/i</p>
        <p className="text-[14px] font-medium text-[#1A1A1A] mb-10">Hartono &amp; Keluarga</p>
        <button
          onClick={onOpen}
          className="px-8 py-3 border border-[#333333] text-[#333333] text-[11px] tracking-[0.2em] uppercase bg-transparent hover:bg-[#333333] hover:text-white transition-all duration-300"
        >
          Buka Undangan
        </button>
      </motion.div>
    </motion.div>
  );
}

// Hero Section - Menggabungkan elemen arsitektur dan alam
function Hero() {
  return (
    <section className="py-28 px-6 text-center relative bg-[#F4F4F4] overflow-hidden">
      {/* Latar Belakang Tekstur */}
      <div className="absolute inset-0 bg-cover bg-center opacity-5" style={{ backgroundImage: "url('https://www.transparenttextures.com/headers/concrete-wall.png')" }}></div>
      
      <Reveal className="relative z-10 max-w-4xl mx-auto">
        {/* Ornamen Garis Horizontal */}
        <div className="flex justify-center gap-1 mb-6">
          <div className="w-12 h-px bg-[#333333]"></div>
          <div className="w-6 h-px bg-[#333333]"></div>
        </div>
        
        <p className="text-[11px] tracking-[0.3em] text-[#777777] mb-4">The Wedding of</p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
          <h2 className="text-5xl md:text-7xl font-light tracking-tighter text-[#1A1A1A]">{DATA.groom.name}</h2>
          <span className="text-3xl text-[#333333]">&</span>
          <h2 className="text-5xl md:text-7xl font-light tracking-tighter text-[#1A1A1A]">{DATA.bride.name}</h2>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-6 h-px bg-[#333333]"></div>
          <div className="w-12 h-px bg-[#333333]"></div>
        </div>
        <p className="text-[12px] text-[#555555] mt-6">{DATA.akadDate}</p>
      </Reveal>
    </section>
  );
}

// Couple Section - Elemen Personal dengan detail minimalis
function PersonCard({ person, role, delay }) {
  return (
    <Reveal delay={delay} className="w-72 group">
      <div className="text-center p-8 border border-[#E0E0E0] bg-white transition-all duration-300 hover:shadow-lg">
        {/* Lingkaran Kosong (Empty Circle) sebagai elemen wabi-sabi */}
        <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-[#D4D4D4] flex items-center justify-center bg-transparent">
          <span className="text-4xl font-light text-[#333333]">{person.initial}</span>
        </div>
        <h3 className="text-2xl font-light text-[#1A1A1A]">{person.fullName.split(" ")[0]}</h3>
        <p className="text-[10px] tracking-[0.2em] text-[#888888] uppercase mt-1">{role}</p>
        <div className="w-8 h-px bg-[#CCCCCC] mx-auto my-4"></div>
        <p className="text-xs text-[#666666] leading-relaxed">
          Putra/Putri dari<br />
          <span className="text-[#444444]">{person.parents}</span>
        </p>
        <p className="text-[11px] text-[#999999] mt-3">{person.instagram}</p>
      </div>
    </Reveal>
  );
}

function Couple() {
  return (
    <section className="py-24 px-6 bg-white">
      <Reveal className="text-center max-w-2xl mx-auto mb-16">
        <div className="flex justify-center gap-1 mb-4">
          <div className="w-8 h-px bg-[#333333]"></div>
          <div className="w-4 h-px bg-[#333333]"></div>
        </div>
        <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-[#1A1A1A]">The Couple</h2>
        <p className="text-[13px] text-[#777777] mt-4">Keluarga yang akan memulai lembaran baru</p>
      </Reveal>
      <div className="flex flex-wrap justify-center gap-12 max-w-5xl mx-auto">
        <PersonCard person={DATA.groom} role="Mempelai Pria" delay={0} />
        <PersonCard person={DATA.bride} role="Mempelai Wanita" delay={0.15} />
      </div>
    </section>
  );
}

// Save The Date - Countdown yang modern dan minimalis
function CountdownUnit({ value, label }) {
  return (
    <div className="text-center">
      <div className="relative w-20 h-20 border border-[#333333] bg-transparent flex items-center justify-center text-3xl font-light text-[#1A1A1A]">
        {String(value).padStart(2, "0")}
      </div>
      <p className="text-[10px] tracking-[0.2em] text-[#888888] uppercase mt-2">{label}</p>
    </div>
  );
}

function SaveTheDate() {
  const t = useCountdown(DATA.weddingDate);
  const addToCalendar = () => {
    const start = DATA.weddingDate.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const end = new Date(DATA.weddingDate.getTime() + 9 * 3600000).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan+${DATA.groom.name}+%26+${DATA.bride.name}&dates=${start}/${end}&location=${encodeURIComponent(DATA.address)}`, "_blank");
  };
  return (
    <section className="py-28 px-6 bg-[#F4F4F4] text-center">
      <Reveal className="max-w-3xl mx-auto">
        <div className="flex justify-center gap-1 mb-6">
          <div className="w-12 h-px bg-[#333333]"></div>
        </div>
        <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-[#1A1A1A]">Save The Date</h2>
        <div className="flex justify-center gap-4 md:gap-8 my-10">
          <CountdownUnit value={t.days} label="Hari" />
          <CountdownUnit value={t.hours} label="Jam" />
          <CountdownUnit value={t.minutes} label="Menit" />
          <CountdownUnit value={t.seconds} label="Detik" />
        </div>
        <button
          onClick={addToCalendar}
          className="px-8 py-3 bg-transparent border border-[#333333] text-[#333333] text-[11px] tracking-[0.2em] uppercase hover:bg-[#333333] hover:text-white transition-all duration-300"
        >
          Tambahkan ke Kalender
        </button>
      </Reveal>
    </section>
  );
}

// Wedding Day - Detail acara dengan sentuhan ikon yang halus
function EventCard({ icon: Icon, title, date, time, delay }) {
  return (
    <Reveal delay={delay} className="w-72">
      <div className="text-center p-8 border border-[#E0E0E0] bg-white">
        <Icon className="text-3xl text-[#333333] mx-auto mb-4" />
        <h3 className="text-2xl font-light text-[#1A1A1A]">{title}</h3>
        <div className="w-8 h-px bg-[#CCCCCC] mx-auto my-3"></div>
        <p className="text-sm text-[#1A1A1A]">{date}</p>
        <p className="text-xs text-[#777777] mt-1">{time}</p>
      </div>
    </Reveal>
  );
}

function WeddingDay() {
  return (
    <section className="py-24 px-6 bg-white text-center">
      <Reveal className="max-w-2xl mx-auto mb-12">
        <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-[#1A1A1A]">Wedding Day</h2>
        <div className="w-12 h-px bg-[#333333] mx-auto my-4"></div>
        <p className="text-[13px] text-[#777777]">Dua insan bersatu dalam ikatan suci</p>
      </Reveal>
      <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">
        <EventCard icon={BiDiamond} title="Akad Nikah" date={DATA.akadDate} time={DATA.akadTime} delay={0} />
        <EventCard icon={GiLoveHowl} title="Resepsi" date={DATA.resepsiDate} time={DATA.resepsiTime} delay={0.15} />
      </div>
      <Reveal delay={0.3} className="max-w-md mx-auto mt-16">
        <div className="p-6 border border-[#E0E0E0] bg-[#F9F9F9]">
          <h4 className="text-lg font-light text-[#1A1A1A]">{DATA.venue}</h4>
          <p className="text-xs text-[#666666] mt-1">{DATA.address}</p>
          <a
            href={DATA.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-4 text-[10px] tracking-[0.2em] text-[#333333] border-b border-[#333333] no-underline"
          >
            Lihat Lokasi
          </a>
        </div>
      </Reveal>
    </section>
  );
}

// RSVP - Formulir dengan gaya yang bersih dan elegan
const inputClass = "w-full bg-[#F9F9F9] border border-[#E0E0E0] px-4 py-3 text-[#333333] text-sm outline-none focus:border-[#333333] transition-all placeholder:text-[#999999]";

function RSVP() {
  const [name, setName] = useState("");
  const [attend, setAttend] = useState("");
  const [guests, setGuests] = useState("1");
  const [done, setDone] = useState(false);
  return (
    <section className="py-24 px-6 bg-[#F4F4F4]">
      <Reveal className="max-w-md mx-auto">
        <h2 className="text-4xl md:text-5xl font-light text-center text-[#1A1A1A]">Konfirmasi Kehadiran</h2>
        <div className="w-12 h-px bg-[#333333] mx-auto my-4"></div>
        <p className="text-center text-sm text-[#777777] mb-8">RSVP</p>
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center p-8 border border-[#E0E0E0] bg-white"
            >
              <div className="w-12 h-12 border border-[#333333] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <p className="text-xl font-light text-[#1A1A1A]">Terima Kasih, {name}!</p>
              <p className="text-sm text-[#777777]">Kehadiran Anda sangat berarti bagi kami.</p>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <input className={inputClass} placeholder="Nama Lengkap" value={name} onChange={e => setName(e.target.value)} />
              <select className={`${inputClass} mt-4`} value={attend} onChange={e => setAttend(e.target.value)}>
                <option value="" disabled>Konfirmasi Kehadiran</option>
                <option value="hadir">Saya akan hadir</option>
                <option value="tidak">Tidak dapat hadir</option>
              </select>
              {attend === "hadir" && (
                <select className={`${inputClass} mt-4`} value={guests} onChange={e => setGuests(e.target.value)}>
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} orang</option>)}
                </select>
              )}
              <button
                onClick={() => { if (name && attend) setDone(true); }}
                className="w-full mt-6 py-3 bg-[#333333] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#1A1A1A] transition-all duration-300"
              >
                Kirim Konfirmasi
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>
    </section>
  );
}

// Gift Section - Informasi rekening yang praktis
function Gift() {
  const [copied, copy] = useCopied();
  return (
    <section className="py-24 px-6 bg-white text-center">
      <Reveal className="max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light text-[#1A1A1A]">Wedding Gift</h2>
        <div className="w-12 h-px bg-[#333333] mx-auto my-4"></div>
        <p className="text-sm text-[#777777] mb-8">Doa restu Anda adalah hadiah terbaik bagi kami.</p>
        <div className="max-w-md mx-auto space-y-4">
          {DATA.bankAccounts.map((acc, i) => (
            <div key={i} className="flex items-center justify-between gap-3 p-4 border border-[#E0E0E0] bg-[#F9F9F9]">
              <div className="text-left">
                <p className="text-[10px] tracking-[0.2em] text-[#888888] uppercase mb-1">{acc.bank}</p>
                <p className="text-sm font-mono text-[#1A1A1A]">{acc.number}</p>
                <p className="text-xs text-[#666666]">{acc.name}</p>
              </div>
              <button
                onClick={() => copy(acc.number.replace(/\s/g, ""), i)}
                className={`px-4 py-1 text-[10px] tracking-wide transition-all ${copied === i ? "bg-[#333333] text-white" : "border border-[#333333] text-[#333333] bg-transparent"}`}
              >
                {copied === i ? "Tersalin" : "Salin"}
              </button>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// Wishes Section - Ucapan dari para tamu
const INIT_WISHES = [
  { name: "Ahmad Farhan", attend: "Hadir", message: "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Barakallah!" },
  { name: "Rini Kartika", attend: "Hadir", message: "Selamat menempuh hidup baru! Semoga selalu bahagia dan dipenuhi keberkahan." },
  { name: "Budi Santoso", attend: "Tidak dapat hadir", message: "Maaf tidak bisa hadir. Doa kami selalu menyertai kalian berdua." },
];

function Wishes() {
  const [wishes, setWishes] = useState(INIT_WISHES);
  const [form, setForm] = useState({ name: "", message: "" });
  const [flash, setFlash] = useState(false);
  const submit = () => {
    if (!form.name || !form.message) return;
    setWishes(p => [{ name: form.name, attend: "—", message: form.message }, ...p]);
    setForm({ name: "", message: "" });
    setFlash(true);
    setTimeout(() => setFlash(false), 2000);
  };
  return (
    <section className="py-24 px-6 bg-[#F4F4F4]">
      <Reveal className="max-w-lg mx-auto">
        <h2 className="text-4xl md:text-5xl font-light text-center text-[#1A1A1A]">Ucapan &amp; Harapan</h2>
        <div className="w-12 h-px bg-[#333333] mx-auto my-4"></div>
        <input className={inputClass} placeholder="Nama Anda" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        <textarea className={`${inputClass} mt-4 min-h-[100px]`} placeholder="Tulis ucapan untuk mempelai..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
        <button
          onClick={submit}
          className={`w-full mt-6 py-3 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 ${flash ? "bg-[#333333] text-white" : "bg-[#333333] text-white hover:bg-[#1A1A1A]"}`}
        >
          {flash ? "Ucapan Terkirim ✓" : "Kirim Ucapan"}
        </button>
        <div className="mt-12 space-y-4">
          <AnimatePresence>
            {wishes.map((w, i) => (
              <motion.div
                key={`${w.name}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="p-4 border-l-4 border-[#333333] bg-white"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A]">{w.name}</p>
                    <p className="text-[10px] text-[#888888] uppercase">{w.attend}</p>
                  </div>
                  <span className="text-lg text-[#CCCCCC]">✧</span>
                </div>
                <p className="text-sm text-[#666666] italic mt-2">"{w.message}"</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}

// Footer - Powered by MuRu tetap dipertahankan
function Footer() {
  return (
    <footer className="py-12 px-6 text-center bg-[#1A1A1A]">
      <div className="flex justify-center gap-2 mb-4">
        <div className="w-6 h-px bg-[#888888]"></div>
      </div>
      <p className="text-[10px] tracking-[0.2em] text-[#888888] uppercase mb-2">Terima Kasih</p>
      <p className="text-xs text-[#CCCCCC]">{DATA.groom.name} &amp; {DATA.bride.name}</p>
      <p className="text-[10px] text-[#666666] mt-2">Powered by <span className="text-[#AAAAAA]">MuRu</span></p>
    </footer>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function MnmlstLine() {
  const [opened, setOpened] = useState(false);
  return (
    <div className="min-h-dvh bg-white">
      <AnimatePresence mode="wait">
        {!opened ? (
          <Cover key="cover" onOpen={() => setOpened(true)} />
        ) : (
          <motion.div key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <Hero />
            <Couple />
            <SaveTheDate />
            <WeddingDay />
            <RSVP />
            <Gift />
            <Wishes />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}