import { useState, useEffect, useRef } from "react";
import { BiMap } from "react-icons/bi";
import { BsInstagram } from "react-icons/bs";
import { FiCheck, FiCopy } from "react-icons/fi";
import { GiRing } from "react-icons/gi";
import { HiMap } from "react-icons/hi";
import { HiMapPin } from "react-icons/hi2";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const WEDDING_DATE = new Date("2026-07-17T08:00:00");
const akad_date = "Sabtu, 17 Juli 2025"

const INITIAL_WISHES = [
  { name: "Hartono", status: "Hadir", msg: "Selamat menempuh hidup baru! Semoga selalu bahagia dan dipenuhi keberkahan." },
  { name: "Cahyono", status: "Hadir", msg: "Selamat menempuh hidup baru!" },
  { name: "Kencono", status: "Tidak Hadir", msg: "Maaf tidak bisa hadir. Doa kami selalu menyertai kalian berdua." },
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function useCountdown(target) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = target - new Date();
      if (diff <= 0) return;
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

// ─── PRIMITIVES ──────────────────────────────────────────────────────────────

function FadeIn({ children }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
    >
      {children}
    </div>
  );
}

function Divider() {
  return <div className="w-16 h-px bg-stone-300 mx-auto my-6" />;
}

function BotanicalBg() {
  return (
    <svg
      viewBox="0 0 500 600"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-5"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M20,580 Q70,480 140,390 Q210,300 270,210 Q320,130 360,60" />
      <path d="M140,390 Q165,360 175,335" /><path d="M140,390 Q112,362 104,338" />
      <path d="M210,300 Q234,272 240,245" /><path d="M210,300 Q184,274 188,248" />
      <path d="M270,210 Q292,183 290,158" />
      <ellipse cx="175" cy="333" rx="12" ry="7" transform="rotate(-30 175 333)" />
      <ellipse cx="239" cy="243" rx="11" ry="6" transform="rotate(-40 239 243)" />
      <ellipse cx="289" cy="156" rx="13" ry="7" transform="rotate(-20 289 156)" />
      <ellipse cx="104" cy="336" rx="11" ry="6" transform="rotate(25 104 336)" />
      <circle cx="140" cy="388" r="3.5" /><circle cx="270" cy="208" r="4" />
      <path d="M480,580 Q430,480 360,390 Q290,300 230,210" />
      <path d="M360,390 Q338,362 328,340" /><path d="M360,390 Q384,365 396,344" />
      <ellipse cx="327" cy="338" rx="12" ry="7" transform="rotate(20 327 338)" />
      <ellipse cx="397" cy="342" rx="13" ry="7" transform="rotate(-15 397 342)" />
      <circle cx="360" cy="388" r="3.5" />
      <path d="M440,20 Q415,65 390,105 Q365,145 340,195" />
      <path d="M390,105 Q410,85 425,68" />
      <ellipse cx="426" cy="66" rx="10" ry="6" transform="rotate(-40 426 66)" />
      <circle cx="390" cy="103" r="3" />
    </svg>
  );
}

// ─── SECTIONS ────────────────────────────────────────────────────────────────
function CoverSection({ onOpen }) {
  const scrollToMain = () => {
    mainRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-stone-50 flex flex-col items-center justify-center px-6 overflow-hidden text-stone-900">
      <BotanicalBg />
      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="text-xs tracking-widest uppercase text-stone-400 mb-8">Wedding Invitation</p>

        <h1 className="text-6xl font-primary text-stone-900 leading-tight">Raphael</h1>
        <p className="text-sm text-stone-400 tracking-widest my-3">and</p>
        <h1 className="text-6xl font-primary text-stone-900 leading-tight text-end">Seraphina</h1>

        <Divider />

        <p className="text-xs tracking-widest uppercase text-stone-400 mb-1">Kepada Yth</p>
        <p className="font-serif text-xl text-stone-700 mb-8">Hartono</p>

        <button
          type="button"
          onClick={onOpen}
          className="px-10 py-3 lg:text-sm text-xs bg-black text-white hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-500 cursor-pointer">
          Open Invitation
        </button>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative bg-white py-52 lg:py-44 px-6 overflow-hidden">

      <BotanicalBg />

      <div className="relative z-10 text-center">

        <FadeIn>
          <p className="text-xs tracking-widest uppercase text-stone-400 mb-4">Wedding Invitation</p>

          <div className="flex items-baseline justify-center mb-1 gap-3">
            <h2 className="text-[32px] sm:text-2xl text-stone-900 mb-1 font-primary">Raphael</h2>
            <p className="text-lg sm:text-xl text-stone-400 tracking-wide mb-1">&</p>
            <h2 className="text-[32px] sm:text-2xl font-primary text-stone-900 ">Seraphina</h2>
          </div>

          <div className="flex flex-col">
            <p className="text-5xl font-primary">17.07.2026</p>
            <div className="w-16 h-px bg-black mx-auto my-6" />
            {/* <p className="text-6xl ">2026</p> */}
          </div>
        </FadeIn>

      </div>

    </section>
  );
}

function Couple() {
  return (
    <section className="bg-white py-16 px-6 text-center">

      <FadeIn>
        <p className="font-primary text-[32px] lg:text-4xl text-stone-900 mb-1">The Wedding of</p>
        <p className="text-xs text-stone-400 tracking-wide mb-10">The pleasure of your company is requested</p>
      </FadeIn>

      <div className="mt-8 mb-16">
        <Divider />
      </div>

      <FadeIn>
        <div className="gap-4 max-w-2xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-2">

            <div className=" text-center">
              <p className="text-5xl font-primary text-stone-900 leading-none mb-3">R</p>
              <h3 className="text-3xl font-primary text-stone-800 mb-1">Raphael</h3>
              <p className="text-xs font-primary text-stone-800">Aldino </p>
              <p className="text-xs text-stone-400 mt-2">Putra dari</p>
              <p className="text-xs text-stone-500">Bapak Drs. Agus &amp; Ibu Rahmawati</p>
              <p className="flex items-center justify-center text-xs text-stone-400 gap-1 mt-1"> <BsInstagram />@raphael.aldino</p>
            </div>

            <div className=" text-center">
              <p className="text-5xl font-primary text-stone-900 leading-none mb-3">S</p>
              <h3 className="text-3xl font-primary text-stone-800 mb-1">Seraphina</h3>
              <p className="text-xs font-primary text-stone-800">Kirana</p>
              <p className="text-xs text-stone-400 mt-2">Putri dari</p>
              <p className="text-xs text-stone-500">Bapak Kirana Wijaya &amp; Ibu dr. Dewi Kusuma</p>
              <p className="flex items-center justify-center text-xs text-stone-400 gap-1 mt-1"><BsInstagram /> @seraphina.laila</p>
            </div>

          </div>


        </div>
      </FadeIn>

    </section>
  )
}

function SaveTheDateSection() {
  const time = useCountdown(WEDDING_DATE);
  return (
    <section className="bg-stone-50 py-20 px-6 text-center">
      <FadeIn>
        <h2 className="text-[32px] lg:text-4xl font-primary text-stone-900 mb-8">Save The Date</h2>

        <div className="mt-8 mb-16">
          <Divider />
        </div>

        <div className="flex justify-center gap-8">
          {[["Hari", time.d], ["Jam", time.h], ["Menit", time.m], ["Detik", time.s]].map(([label, val]) => (
            <div key={label}>
              <p className="text-4xl lg:text-[52px] text-stone-900">{String(val).padStart(2, "0")}</p>
              <p className="text-xs tracking-widest text-stone-400 mt-3">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <a
            href="https://calendar.google.com/calendar/r/eventedit?text=Wedding+Raphael+%26+Seraphina&dates=20260430T010000Z/20260430T060000Z"
            target="_blank"
            rel="noreferrer"
            className="inline-block  px-8 py-2.5 text-xs lg:text-sm bg-black text-white hover:shadow-xl transition-all duration-300">
            Tambahkan Ke Kalender
          </a>
        </div>
      </FadeIn>
    </section>
  );
}

function WeddingDaySection() {
  return (
    <section className="bg-white py-20 px-6 text-center">
      <FadeIn>

        <h2 className="text-[32px] lg:text-4xl font-primary text-stone-900 mb-2">It's Wedding Day</h2>

        <p className="text-xs text-stone-400 leading-relaxed mb-2">
          True love stands by each other's side on<br />good days and stands closer on bad days
        </p>

        <div className="mt-8 mb-16">
          <Divider />
        </div>

        <p className="text-2xl font-primary text-stone-900 mb-12">{akad_date}</p>

        <div className="max-w-sm mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            <div className="text-center">
              <GiRing className="mx-auto text-3xl" />
              <p className="text-xl font-primary text-stone-900">Akad Nikah</p>
              <p className="text-xs text-stone-400 mt-1">08:00 - Selesai</p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <img src="mnmlst.png" alt="" className="w-7" />
              <p className=" text-xl font-primary text-stone-900">Resepsi</p>
              <p className="text-xs text-stone-400 mt-1">10:00 - Selesai</p>
            </div>

          </div>
        </div>

        <div className="mt-20">
          {/* <p className="text-xs tracking-widest uppercase text-stone-400 mb-3">Lokasi</p> */}
          {/* <HiMap className="text-3xl mx-auto mb-2" />
          <BiMap className="text-3xl d mx-auto mb-2" />
          */}
          <HiMapPin className="text-[28px] mx-auto mb-2" />
          <p className="text-xl font-primary text-stone-900 mb-1">Taciro Grand Ballroom</p>
          <p className="text-xs text-stone-500 mb-6">Jl. Bambang Utoyo No. 118A, Palembang, Sumatera Selatan</p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-black text-white px-8 py-2.5 text-sm hover:shadow-xl transition-all duration-300">
            Lihat Peta
          </a>
        </div>

      </FadeIn>
    </section>
  );
}


function RSVPSection() {
  const [name, setName] = useState("");
  const [attend, setAttend] = useState(null);
  const [events, setEvents] = useState([]);
  const [count, setCount] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const toggleEvent = (ev) =>
    setEvents((prev) => prev.includes(ev) ? prev.filter((x) => x !== ev) : [...prev, ev]);

  const handleSubmit = () => {
    if (!name.trim() || attend === null) return;
    setSubmitted(true);
  };

  const toggleBtn = (active) =>
    `py-2.5 px-4 text-sm border  transition-all duration-200 cursor-pointer ${active
      ? "border-stone-900 bg-stone-900 text-stone-50"
      : "border-stone-300 bg-white text-stone-600 hover:border-stone-500"
    }`;

  if (submitted) {
    return (
      <section className="bg-white py-20 px-6 text-center">
        <p className="font-primary text-2xl text-stone-900 mb-3">Terima kasih, {name}!</p>
        <p className="text-sm text-stone-400">Konfirmasi kehadiran Anda telah kami terima.</p>
      </section>
    );
  }

  return (
    <section className="bg-white py-20 px-6">
      <FadeIn>
        <h2 className="font-serif text-3xl font-normal text-stone-900 text-center mb-10">Konfirmasi Kehadiran</h2>
        <div className="max-w-xs mx-auto space-y-6">
          <input
            className="w-full border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-700 focus:outline-none focus:border-stone-600 placeholder:text-stone-300"
            placeholder="Nama"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div>
            <p className="text-xs text-stone-400 text-center mb-3">Apakah Kamu Akan Hadir?</p>
            <div className="flex justify-center gap-3">
              {["Hadir", "Tidak Hadir"].map((opt) => (
                <button key={opt} type="button" onClick={() => setAttend(opt)} className={toggleBtn(attend === opt)}>
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {attend === "Hadir" && (
            <>
              <div>
                <p className="text-xs text-stone-400 text-center mb-3">Acara Mana Yang Akan Kamu Hadiri?</p>
                <div className="flex justify-center gap-3 mb-3">
                  {["Akad Nikah", "Resepsi"].map((ev) => (
                    <button key={ev} type="button" onClick={() => toggleEvent(ev)} className={toggleBtn(events.includes(ev))}>
                      {ev}
                    </button>
                  ))}
                </div>
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setEvents(["Akad Nikah", "Resepsi"])}
                    className={`px-8 py-2.5 text-sm border transition-all duration-200 cursor-pointer ${events.length === 2
                      ? "border-stone-900 bg-stone-900 text-stone-50"
                      : "border-stone-300 bg-white text-stone-600 hover:border-stone-500"
                      }`}
                  >
                    Hadir semua
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs text-stone-400 text-center mb-3">Jumlah Tamu Yang Akan Hadir Termasuk Kamu</p>
                <div className="flex items-center justify-center gap-6">
                  <button
                    type="button"
                    onClick={() => setCount((c) => Math.max(1, c - 1))}
                    className="w-8 h-8 rounded-full border border-stone-300 text-stone-600 flex items-center justify-center text-lg hover:border-stone-600 transition-colors cursor-pointer">
                    −
                  </button>
                  <span className="font-serif text-2xl text-stone-900 w-6 text-center">{count}</span>
                  <button
                    type="button"
                    onClick={() => setCount((c) => c + 1)}
                    className="w-8 h-8 rounded-full border border-stone-900 bg-stone-900 text-stone-50 flex items-center justify-center text-lg hover:bg-stone-700 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </>
          )}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full inline-block border border-stone-400 text-stone-600 px-8 py-2.5 text-xs tracking-widest uppercase hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-300"
            >
              Konfirmasi
            </button>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function GiftSection() {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard?.writeText("1234567890");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section className="bg-stone-50 py-20 px-6">
      <FadeIn>
        <h2 className="text-3xl font-primary text-stone-900 text-center mb-4">Wedding Gift</h2>
        <p className="text-xs text-stone-400 text-center leading-relaxed mb-8 max-w-xs mx-auto">
          Tanpa mengurangi rasa hormat, apabila Bapak/Ibu/Saudara/i berkenan memberikan tanda kasih, kami persilahkan untuk menyampaikannya melalui nomor rekening berikut
        </p>
        <div className="max-w-xs mx-auto border border-stone-200  p-4 bg-white">
          <p className="text-xs text-stone-400 mb-1">Muamalat</p>
          <div className="flex justify-between items-center">
            <p className="font-serif text-xl text-stone-900 tracking-wide">1234 5678 90</p>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-1 text-xs border border-stone-300 px-4 py-1.5 text-stone-500 hover:border-stone-600 transition-colors cursor-pointer">
              {copied ? (
                <>
                  <FiCheck size={12} />
                  <p> Tersalin</p>
                </>
              ) : (
                <>
                  <FiCopy size={12} />
                  <p> Salin</p>
                </>)}
            </button>
          </div>
          <p className="text-xs text-stone-400 mt-1">Raphael Aldino P.</p>
        </div>
      </FadeIn>
    </section>
  );
}

function WishesSection() {
  const [wish, setWish] = useState("");
  const [allWishes, setAllWishes] = useState(INITIAL_WISHES);
  const [showAll, setShowAll] = useState(false);

  const handleSend = () => {
    if (!wish.trim()) return;
    setAllWishes((prev) => [{ name: "Anda", status: "Hadir", msg: wish }, ...prev]);
    setWish("");
  };

  const displayed = showAll ? allWishes : allWishes.slice(0, 3);

  return (
    <section className="bg-white py-20 px-6">
      <FadeIn>
        <h2 className="font-serif text-3xl font-normal text-stone-900 text-center mb-8">Ucapan dan Harapan</h2>
        <div className="max-w-xs mx-auto">
          <textarea
            className="w-full border border-stone-300 bg-white px-4 py-3 text-sm text-stone-700  focus:outline-none focus:border-stone-600 placeholder:text-stone-300 resize-none h-24 mb-3"
            placeholder="Tulis ucapan untuk mempelai..."
            value={wish}
            onChange={(e) => setWish(e.target.value)} />
          <button
            type="button"
            onClick={handleSend}
            className="w-full py-2.5 border border-stone-300 text-stone-600 text-sm hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-300 mb-6 cursor-pointer">
            Kirim
          </button>

          <div className="space-y-3">
            {displayed.map((w, i) => (
              <div key={i} className="border border-stone-200  p-4 bg-stone-50">
                <p className="text-sm font-medium text-stone-700">{w.name}</p>
                <p className="text-xs text-stone-400 mb-2">{w.status}</p>
                <p className="text-sm text-stone-600 leading-relaxed">{w.msg}</p>
              </div>
            ))}
          </div>

          {allWishes.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="w-full mt-4 py-2.5 border border-stone-300 text-stone-500 text-sm  hover:border-stone-600 transition-colors cursor-pointer">
              {showAll ? "Tutup" : "Komentar Lainnya"}
            </button>
          )}
        </div>
      </FadeIn>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="bg-stone-900 py-12 px-6 text-center">
      <Divider />
      <p className="font-primary text-lg text-stone-50">Raphael & Sera</p>
      <p className="text-xs text-stone-500 mt-1">{akad_date}</p>
      <p className="text-xs text-stone-400 mt-4 tracking-wide">
        Powered By<br />
        <span className="font-semibold text-stone-500">MuRu</span>
      </p>
    </footer>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function Minimalist() {
  const [opened, setOpened] = useState(false)

  return (
    <div className="font-sans text-stone-900 bg-stone-50">

      {!opened ? (
        <CoverSection key="cover" onOpen={() => setOpened(true)} />
      ) : (
        <div key="main">
          <HeroSection />
          <Couple />
          <SaveTheDateSection />
          <WeddingDaySection />
          {/* <RSVPSection /> */}
          <GiftSection />
          {/* <WishesSection /> */}
          <FooterSection />
        </div>
      )}



    </div>
  );
}
