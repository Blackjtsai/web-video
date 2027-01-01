// ============================================================
// 檔案名稱：MobilePage.tsx
// 中文名稱：手機版頁面
// 功能說明：?layout=mobile 捲動式回憶錄：每日路線卡、照片時刻卡、口播 FAB
// 所屬模組：components
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================

import { useEffect, useRef, useState } from "react";
import "./MobilePage.css";
import "./MobileTrip.css";
import { CHAPTERS } from "../registry/chapters";
import { PDF_FILE, placeUrl } from "../registry/trip";
import { Lightbox } from "./Lightbox";
import { PHOTO_SIZES } from "../registry/photoSizes";
import { RouteMap } from "./RouteMap";

/** 口播段落（唯一真相源＝各章步數）；每章第一步指向章節錨點。 */
const SEGMENTS = CHAPTERS.flatMap(c =>
  c.data.steps.map((_, i) => ({ id: c.id, step: i + 1, cardId: i === 0 ? `mp-s-${c.id}` : `mp-c-${c.id}-${i + 1}` })));

const CHAPTER_GROUPS = (() => {
  let start = 0;
  return CHAPTERS.map(c => { const g = { label: c.title, start, end: start + c.narrations.length - 1 }; start += c.narrations.length; return g; });
})();

function scrollToCard(idx: number) {
  const seg = SEGMENTS[idx];
  if (!seg) return;
  const el = document.getElementById(seg.cardId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function MobileAudioFab({ baseUrl, onLock }: { baseUrl: string; onLock: (v: boolean) => void }) {
  const [playing, setPlaying]       = useState(false);
  const [index, setIndex]           = useState(0);
  const [showScrubber, setShowScrubber] = useState(false);
  const [scrubIdx, setScrubIdx]     = useState(0);
  const audioRef    = useRef<HTMLAudioElement | null>(null);
  const indexRef    = useRef(index);
  const lpTimer     = useRef<ReturnType<typeof setTimeout> | null>(null);
  indexRef.current  = index;

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    audio.addEventListener("ended", () => {
      const next = indexRef.current + 1;
      if (next < SEGMENTS.length) setIndex(next);
      else { setPlaying(false); setIndex(0); }
    });
    return () => { audio.pause(); audio.src = ""; };
  }, []);

  useEffect(() => { onLock(playing); }, [playing, onLock]);
  useEffect(() => { scrollToCard(index); }, [index]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const seg = SEGMENTS[index];
    if (!seg) return;
    if (playing) { audio.src = `${baseUrl}audio/${seg.id}/${seg.step}.mp3`; audio.play().catch(() => {}); }
    else audio.pause();
  }, [index, playing, baseUrl]);

  const longFired  = useRef(false);
  const startPos   = useRef<{ x: number; y: number } | null>(null);

  const openScrubber = () => {
    longFired.current = true;
    setPlaying(false);
    setScrubIdx(index);
    setShowScrubber(true);
    if (navigator.vibrate) navigator.vibrate(40);
  };
  const cancelLongPress = () => {
    if (lpTimer.current) { clearTimeout(lpTimer.current); lpTimer.current = null; }
  };
  const handlePointerDown = (e: React.PointerEvent) => {
    startPos.current = { x: e.clientX, y: e.clientY };
    longFired.current = false;
    lpTimer.current = setTimeout(openScrubber, 500);
  };
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!startPos.current || !lpTimer.current) return;
    const dx = Math.abs(e.clientX - startPos.current.x);
    const dy = Math.abs(e.clientY - startPos.current.y);
    if (dx > 8 || dy > 8) cancelLongPress();
  };
  const handlePointerUp = () => cancelLongPress();
  const handleClick = () => {
    if (longFired.current) { longFired.current = false; return; }
    if (!showScrubber) setPlaying(p => !p);
  };
  const confirmScrub = (idx: number) => {
    setShowScrubber(false);
    setIndex(idx);
    setPlaying(true);
  };

  const circ = 125.7;
  const dash = circ - (index / SEGMENTS.length) * circ;

  return (
    <>
      <button
        className={`mp-audio-fab ${playing ? "mp-audio-fab--playing" : ""}`}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={cancelLongPress}
        onPointerCancel={cancelLongPress}
        aria-label={playing ? "暫停" : "播放口播導覽"}
        style={{ touchAction: "none" }}
      >
        <svg className="mp-fab-ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="20" className="mp-fab-ring-bg" />
          <circle cx="22" cy="22" r="20" className="mp-fab-ring-fill"
            strokeDasharray={circ} strokeDashoffset={dash} />
        </svg>
        <span className="mp-fab-icon">{playing ? "⏸" : "🔊"}</span>
      </button>
      {showScrubber && (
        <div className="mp-scrubber-overlay" onPointerDown={() => setShowScrubber(false)}>
          <div className="mp-scrubber-sheet" onPointerDown={e => e.stopPropagation()}>
            <div className="mp-scrubber-handle" />
            <div className="mp-scrubber-current">
              <span className="mp-scrubber-current-ch">
                {CHAPTER_GROUPS.find(c => scrubIdx >= c.start && scrubIdx <= c.end)?.label}
              </span>
              <span className="mp-scrubber-current-num">{scrubIdx + 1} / {SEGMENTS.length}</span>
            </div>
            <div className="mp-scrubber-chips">
              {CHAPTER_GROUPS.map(ch => (
                <button
                  key={ch.label}
                  className={`mp-scrubber-chip ${scrubIdx >= ch.start && scrubIdx <= ch.end ? "mp-scrubber-chip--active" : ""}`}
                  onPointerDown={e => { e.stopPropagation(); setScrubIdx(ch.start); scrollToCard(ch.start); }}
                >{ch.label}</button>
              ))}
            </div>
            <input
              type="range" className="mp-scrubber-range"
              min={0} max={SEGMENTS.length - 1} value={scrubIdx}
              onChange={e => { const v = Number(e.target.value); setScrubIdx(v); scrollToCard(v); }}
            />
            <div className="mp-scrubber-ticks">
              {CHAPTER_GROUPS.map(ch => (
                <span key={ch.label} className="mp-scrubber-tick"
                  style={{ left: `${(ch.start / (SEGMENTS.length - 1)) * 100}%` }}>
                  {ch.label}
                </span>
              ))}
            </div>
            <button className="mp-scrubber-confirm" onPointerDown={() => confirmScrub(scrubIdx)}>
              從這裡播放
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** 手機版主頁：Hero → 開場 → 每日（路線＋時刻） → 回味。 */
export function MobilePage({ baseUrl }: { baseUrl: string }) {
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    root.style.overflowY = "auto";
    root.style.overflowX = "hidden";
    root.style.height = "100dvh";
    root.scrollTop = 0;
    return () => { root.style.overflowY = ""; root.style.overflowX = ""; root.style.height = ""; };
  }, []);

  // 播放時鎖定手動捲動（touchmove ref；勿用透明 overlay，iOS bug）
  const scrollLockedRef = useRef(false);
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    const prevent = (e: TouchEvent) => { if (scrollLockedRef.current) e.preventDefault(); };
    root.addEventListener("touchmove", prevent, { passive: false });
    return () => root.removeEventListener("touchmove", prevent);
  }, []);

  const [zoom, setZoom] = useState<string | null>(null);
  const isLineBrowser = navigator.userAgent.indexOf("Line/") > -1;
  const img = (n: string) => `${baseUrl}images-mobile/${n}.jpg`;
  const size = (n: string) => ({ width: PHOTO_SIZES[n]![0], height: PHOTO_SIZES[n]![1] });

  return (
    <div className="mp-root">
      {isLineBrowser && (
        <div className="mp-line-banner">請點右上角<strong> ··· </strong>→<strong> 在瀏覽器中開啟 </strong>以獲得最佳體驗</div>
      )}
      <div id="mp-s-coldopen" className="mt-hero">
        <img {...size("cover")} src={img("cover")} alt="2025 北海道滑雪自駕" />
        <div className="mt-hero-sub">Eason &amp; Nick 的雪地自駕</div>
        <div className="mt-hero-title">北海道六天五夜</div>
        <div className="mt-hero-date">2025 / 12 / 06 — 12 / 11</div>
      </div>

      <div className="mt-sec">
        <div id="mp-c-coldopen-2" className="mt-card">
          <button className="mt-photo" onClick={() => setZoom(`${baseUrl}images/map.jpg`)} aria-label="放大路線圖">
            <img {...size("map")} src={img("map")} alt="六天五夜路線圖" />
          </button>
          <p>點圖放大。AI 生成示意圖，位置與比例僅供參考。</p>
        </div>
      </div>

      <nav className="mt-jump" aria-label="跳到某一天">
        {CHAPTERS.filter(c => c.id.startsWith("day")).map(c => (
          <button key={c.id} onClick={() => document.getElementById(`mp-s-${c.id}`)?.scrollIntoView({ behavior: "smooth" })}>
            <b>{c.data.meta.dtag.match(/\d\d\.\d\d/)![0].replace(".", "/")}</b><span>{c.title}</span>
          </button>
        ))}
      </nav>

      {CHAPTERS.map(c => {
        const { meta, steps } = c.data;
        const isOpen = c.id === "coldopen";
        return (
          <section key={c.id} id={isOpen ? undefined : `mp-s-${c.id}`} className="mt-sec">
            {!isOpen && <div className="mt-head">
              <span>{c.title}</span>
              <small>{meta.dtag}</small>
              <h2>{meta.dtitle}</h2>
            </div>}
            {meta.route.length > 1 && <div className="mt-card"><RouteMap only={c.id} /></div>}
            {steps.map((st, i) => isOpen && i < 2 ? null : (
              <article key={i} id={`mp-c-${c.id}-${i + 1}`} className="mt-card">
                <div className="mt-meta">{st.time && <b>{st.time}</b>}<span>{st.tag}</span></div>
                <h3>{st.title}</h3>
                <p>{st.note}</p>
                {st.photos.length > 0 && (
                  <div className={`mt-photos mt-photos--${st.photos.length}`}>
                    {st.photos.map(n => (
                      <button key={n} className="mt-photo" onClick={() => setZoom(`${baseUrl}images/${n}.jpg`)} aria-label="放大照片">
                        <img {...size(n)} src={img(n)} alt={st.title} loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
                {st.place && <a className="mt-place" href={placeUrl(st.place[1])} target="_blank" rel="noopener noreferrer">📍 {st.place[0]}</a>}
              </article>
            ))}
            {meta.hotel && (
              <div className="mt-card">
                <div className="mt-meta"><span>🏨 當晚住宿</span></div>
                <a className="mt-place" href={placeUrl(meta.hotel[1])} target="_blank" rel="noopener noreferrer">📍 {meta.hotel[0]}</a>
              </div>
            )}
          </section>
        );
      })}

      <div className="mt-pdf"><a className="mt-route-btn" href={`${baseUrl}${PDF_FILE}`} download={PDF_FILE}>⬇️ 下載行程回憶錄 PDF</a></div>
      <div className="mt-end">北海道，下次再來。</div>
      {zoom && <Lightbox src={zoom} onClose={() => setZoom(null)} />}
      <MobileAudioFab baseUrl={baseUrl} onLock={v => { scrollLockedRef.current = v; }} />
    </div>
  );
}
