import { useState, useEffect, useRef } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const WEDDING_DATE = new Date("2026-04-30T08:00:00");

// Ganti dengan URL Apps Script lo setelah deploy
const SHEETS_URL = "PASTE_YOUR_URL_HERE";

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

function CoverSection({ mainRef }) {
  const scrollToMain = () => {
    mainRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-stone-50 flex flex-col items-center justify-center px-6 py-20 overflow-hidden text-stone-900">
      <BotanicalBg />
      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="text-xs tracking-widest uppercase text-stone-400 mb-8">Wedding Invitation</p>

        <h1 className="font-serif text-6xl font-normal text-stone-900 leading-tight">Raphael</h1>
        <p className="text-sm text-stone-400 tracking-widest my-3">and</p>
        <h1 className="font-serif text-6xl font-normal text-stone-900 leading-tight">Seraphina</h1>

        <Divider />

        <p className="text-xs tracking-widest uppercase text-stone-400 mb-1">Kepada Yth</p>
        <p className="font-serif text-xl text-stone-700 mb-8">Hartono</p>

        <button
          type="button"
          onClick={scrollToMain}
          className="border border-stone-400 text-stone-600 px-10 py-3 text-xs tracking-widest uppercase hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-500 cursor-pointer"
        >
          Open Invitation
        </button>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative bg-white py-20 px-6 overflow-hidden">
      <BotanicalBg />
      <div className="relative z-10 text-center">
        <FadeIn>
          <p className="text-xs tracking-widest uppercase text-stone-400 mb-2">Wedding Invitation</p>
          <h2 className="font-serif text-4xl font-normal text-stone-900 mb-1">Raphael</h2>
          <p className="text-sm text-stone-400 tracking-wide mb-1">and</p>
          <h2 className="font-serif text-4xl font-normal text-stone-900 mb-2">Seraphina</h2>
          <p className="text-sm text-stone-500 mb-10">30 April 2026</p>
        </FadeIn>

        <FadeIn>
          <p className="font-serif text-3xl text-stone-900 mb-1">The Wedding of</p>
          <p className="text-xs text-stone-400 tracking-wide mb-10">The pleasure of your company is requested</p>
        </FadeIn>

        <FadeIn>
          <div className="flex items-start justify-center gap-4 max-w-sm mx-auto">
            <div className="flex-1 text-center">
              <p className="font-serif text-7xl font-normal text-stone-900 leading-none mb-3">R</p>
              <p className="text-sm font-medium text-stone-800">Raphael Aldino Prasetyo</p>
              <p className="text-xs text-stone-400 mt-2">Putra dari</p>
              <p className="text-xs text-stone-500">Bapak Drs. Agus &amp; Ibu Rahmawati</p>
              <p className="text-xs text-stone-400 mt-1">@raphael.aldino</p>
            </div>
            <div className="font-serif text-2xl text-stone-400 mt-8">&amp;</div>
            <div className="flex-1 text-center">
              <p className="font-serif text-7xl font-normal text-stone-900 leading-none mb-3">S</p>
              <p className="text-sm font-medium text-stone-800">Seraphina Laila Kirana</p>
              <p className="text-xs text-stone-400 mt-2">Putri dari</p>
              <p className="text-xs text-stone-500">Bapak Kirana Wijaya &amp; Ibu dr. Dewi Kusuma</p>
              <p className="text-xs text-stone-400 mt-1">@raphael.aldino</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function SaveTheDateSection() {
  const time = useCountdown(WEDDING_DATE);
  return (
    <section className="bg-stone-50 py-20 px-6 text-center">
      <FadeIn>
        <h2 className="font-serif text-3xl font-normal text-stone-900 mb-8">Save The Date</h2>
        <div className="flex justify-center gap-8">
          {[["Hari", time.d], ["Jam", time.h], ["Menit", time.m], ["Detik", time.s]].map(([label, val]) => (
            <div key={label}>
              <p className="font-serif text-4xl font-normal text-stone-900">{String(val).padStart(2, "0")}</p>
              <p className="text-xs tracking-widest text-stone-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <a
            href="https://calendar.google.com/calendar/r/eventedit?text=Wedding+Raphael+%26+Seraphina&dates=20260430T010000Z/20260430T060000Z"
            target="_blank"
            rel="noreferrer"
            className="inline-block border border-stone-400 text-stone-600 px-8 py-2.5 text-xs tracking-widest uppercase hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-300"
          >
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
        <h2 className="font-serif text-3xl font-normal text-stone-900 mb-2">It's Wedding Day</h2>
        <p className="text-xs text-stone-400 leading-relaxed mb-2">
          True love stands by each other's side on<br />good days and stands closer on bad days
        </p>
        <Divider />
        <p className="font-serif text-2xl font-normal text-stone-900 mb-10">Saturday, 30 April 2026</p>

        <div className="flex justify-center gap-16">
          <div className="text-center">
            <p className="font-serif text-xl font-normal text-stone-900">Akad Nikah</p>
            <p className="text-xs text-stone-400 mt-1">08:00 - Selesai</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-xl font-normal text-stone-900">Resepsi</p>
            <p className="text-xs text-stone-400 mt-1">10:00 - Selesai</p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function VenueSection() {
  return (
    <section className="bg-stone-50 py-16 px-6 text-center">
      <FadeIn>
        <p className="text-xs tracking-widest uppercase text-stone-400 mb-3">Lokasi</p>
        <p className="font-serif text-xl font-semibold text-stone-900 mb-1">Taciro Grand Ballroom</p>
        <p className="text-xs text-stone-500 mb-6">Jl. Bambang Utoyo No. 118A, Palembang, Sumatera Selatan</p>
        <a
          href="https://maps.google.com"
          target="_blank"
          rel="noreferrer"
          className="inline-block border border-stone-400 text-stone-600 px-8 py-2.5 text-xs tracking-widest uppercase hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-300"
        >
          Lihat Peta
        </a>
      </FadeIn>
    </section>
  );
}

function RSVPSection({ onSubmitSuccess }) {
  const [name, setName] = useState("");
  const [attend, setAttend] = useState(null);
  const [events, setEvents] = useState([]);
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const toggleEvent = (ev) =>
    setEvents((prev) => prev.includes(ev) ? prev.filter((x) => x !== ev) : [...prev, ev]);

  const handleSubmit = async () => {
    if (!name.trim() || attend === null) {
      setError("Mohon isi nama dan pilih kehadiran.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await fetch(SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: name.trim(),
          hadir: attend,
          acara: events.join(", "),
          ucapan: "",
        }),
      });
      setSubmitted(true);
      onSubmitSuccess();
    } catch {
      setError("Gagal mengirim. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const toggleBtn = (active) =>
    `py-2.5 px-4 text-sm border rounded-full transition-all duration-200 cursor-pointer ${
      active
        ? "border-stone-900 bg-stone-900 text-stone-50"
        : "border-stone-300 bg-white text-stone-600 hover:border-stone-500"
    }`;

  if (submitted) {
    return (
      <section className="bg-white py-20 px-6 text-center">
        <p className="font-serif text-2xl text-stone-900 mb-3">Terima kasih, {name}!</p>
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
            className="w-full border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-700 rounded-full focus:outline-none focus:border-stone-600 placeholder:text-stone-300"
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
                    className={`px-8 py-2.5 text-sm border rounded-full transition-all duration-200 cursor-pointer ${
                      events.length === 2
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
                    className="w-8 h-8 rounded-full border border-stone-300 text-stone-600 flex items-center justify-center text-lg hover:border-stone-600 transition-colors cursor-pointer"
                  >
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

          {error && <p className="text-xs text-red-400 text-center">{error}</p>}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-2.5 bg-white border border-stone-300 text-stone-700 text-sm rounded-full hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-300 cursor-pointer disabled:opacity-50"
            >
              {loading ? "Mengirim..." : "Konfirmasi"}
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
        <h2 className="font-serif text-3xl font-normal text-stone-900 text-center mb-4">Wedding Gift</h2>
        <p className="text-xs text-stone-400 text-center leading-relaxed mb-8 max-w-xs mx-auto">
          Tanpa mengurangi rasa hormat, apabila Bapak/Ibu/Saudara/i berkenan memberikan tanda kasih, kami persilahkan untuk menyampaikannya melalui nomor rekening berikut
        </p>
        <div className="max-w-xs mx-auto border border-stone-200 rounded-lg p-4 bg-white">
          <p className="text-xs text-stone-400 mb-1">Muamalat</p>
          <div className="flex justify-between items-center">
            <p className="font-serif text-xl text-stone-900 tracking-wide">1234 5678 90</p>
            <button
              type="button"
              onClick={handleCopy}
              className="text-xs border border-stone-300 rounded-full px-4 py-1.5 text-stone-500 hover:border-stone-600 transition-colors cursor-pointer"
            >
              {copied ? "Tersalin" : "Salin"}
            </button>
          </div>
          <p className="text-xs text-stone-400 mt-1">Raphael Aldino P.</p>
        </div>
      </FadeIn>
    </section>
  );
}

function WishesSection({ refreshTrigger }) {
  const [wish, setWish] = useState("");
  const [namaUcapan, setNamaUcapan] = useState("");
  const [allWishes, setAllWishes] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loadingFetch, setLoadingFetch] = useState(true);
  const [loadingSend, setLoadingSend] = useState(false);

  const fetchWishes = async () => {
    try {
      const res = await fetch(SHEETS_URL);
      const json = await res.json();
      if (json.success) {
        const parsed = json.data
          .filter((row) => row.ucapan)
          .map((row) => ({ name: row.nama, status: row.hadir, msg: row.ucapan }))
          .reverse();
        setAllWishes(parsed);
      }
    } catch {
      // jaringan gagal, tampilkan kosong
    } finally {
      setLoadingFetch(false);
    }
  };

  useEffect(() => { fetchWishes(); }, [refreshTrigger]);

  const handleSend = async () => {
    if (!wish.trim() || !namaUcapan.trim()) return;
    setLoadingSend(true);
    try {
      await fetch(SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: namaUcapan.trim(),
          hadir: "",
          acara: "",
          ucapan: wish.trim(),
        }),
      });
      setWish("");
      setNamaUcapan("");
      // tunggu sebentar lalu refetch biar data dari Sheets kebaca
      setTimeout(fetchWishes, 1500);
    } catch {
      // silent fail
    } finally {
      setLoadingSend(false);
    }
  };

  const displayed = showAll ? allWishes : allWishes.slice(0, 3);

  return (
    <section className="bg-white py-20 px-6">
      <FadeIn>
        <h2 className="font-serif text-3xl font-normal text-stone-900 text-center mb-8">Ucapan dan Harapan</h2>
        <div className="max-w-xs mx-auto">
          <input
            className="w-full border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-700 rounded-full focus:outline-none focus:border-stone-600 placeholder:text-stone-300 mb-3"
            placeholder="Nama kamu"
            value={namaUcapan}
            onChange={(e) => setNamaUcapan(e.target.value)}
          />
          <textarea
            className="w-full border border-stone-300 bg-white px-4 py-3 text-sm text-stone-700 rounded-lg focus:outline-none focus:border-stone-600 placeholder:text-stone-300 resize-none h-24 mb-3"
            placeholder="Tulis ucapan untuk mempelai..."
            value={wish}
            onChange={(e) => setWish(e.target.value)}
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={loadingSend}
            className="w-full py-2.5 border border-stone-300 text-stone-600 text-sm rounded-full hover:bg-stone-900 hover:text-stone-50 hover:border-stone-900 transition-all duration-300 mb-6 cursor-pointer disabled:opacity-50"
          >
            {loadingSend ? "Mengirim..." : "Kirim"}
          </button>

          {loadingFetch ? (
            <p className="text-xs text-stone-400 text-center py-4">Memuat ucapan...</p>
          ) : allWishes.length === 0 ? (
            <p className="text-xs text-stone-400 text-center py-4">Belum ada ucapan. Jadilah yang pertama!</p>
          ) : (
            <>
              <div className="space-y-3">
                {displayed.map((w, i) => (
                  <div key={i} className="border border-stone-200 rounded-lg p-4 bg-stone-50">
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
                  className="w-full mt-4 py-2.5 border border-stone-300 text-stone-500 text-sm rounded-full hover:border-stone-600 transition-colors cursor-pointer"
                >
                  {showAll ? "Tutup" : "Komentar Lainnya"}
                </button>
              )}
            </>
          )}
        </div>
      </FadeIn>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="bg-stone-50 py-12 px-6 text-center">
      <Divider />
      <p className="font-serif text-lg text-stone-800">Rizky dan Herni</p>
      <p className="text-xs text-stone-400 mt-1">Saturday, 16 April 2026</p>
      <p className="text-xs text-stone-300 mt-4 tracking-wide">
        Powered By<br />
        <span className="font-semibold text-stone-400 tracking-widest">MuRu</span>
      </p>
    </footer>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function App() {
  const mainRef = useRef(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  return (
    <div className="font-sans text-stone-900 bg-stone-50">
      <CoverSection mainRef={mainRef} />
      <div ref={mainRef}>
        <HeroSection />
        <SaveTheDateSection />
        <WeddingDaySection />
        <VenueSection />
        <RSVPSection onSubmitSuccess={() => setRefreshTrigger((n) => n + 1)} />
        <GiftSection />
        <WishesSection refreshTrigger={refreshTrigger} />
        <FooterSection />
      </div>
    </div>
  );
}
