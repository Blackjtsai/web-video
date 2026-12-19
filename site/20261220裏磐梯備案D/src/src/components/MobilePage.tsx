// ============================================================
// 檔案名稱：MobilePage.tsx
// 中文名稱：手機版頁面
// 功能說明：?layout=mobile 的捲動式行程頁，依各章 data.ts 渲染卡片，並含口播 FAB 與 Scrubber
// 所屬模組：components
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================
import { useEffect, useRef, useState } from "react";
import "./MobilePage.css";
import { CREDITS } from "../registry/credits";
import type { MapRef, Step } from "../registry/trip";
import * as CO from "../chapters/01-coldopen/data";
import * as PB from "../chapters/02-plan-d/data";
import * as D1 from "../chapters/03-day1/data";
import * as D2 from "../chapters/04-day2/data";
import * as D3 from "../chapters/05-day3/data";
import * as D4 from "../chapters/06-day4/data";
import * as D5 from "../chapters/07-day5/data";
import * as MK from "../chapters/08-must-know/data";
import { LIVE_LINKS, MAPS, PDF_FILE, RESORT_LINKS, TICKET_LINKS } from "./SplitEnding";
import { TrailChart } from "./TrailChart";
import { RouteMap } from "./RouteMap";
import { ROUTE_DAYS } from "../registry/routeDays";

/** 地圖按鈕：英文搜尋字串開 Google Maps。 */
function MapBtn({ q }: { q: string }) {
  return (
    <a href={`https://maps.google.com/?q=${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer"
       className="mp-map-btn" aria-label="開啟 Google 地圖" onClick={e => e.stopPropagation()}>
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    </a>
  );
}

interface Chap {
  id: string; key: string; label: string; anchor: string;
  steps: Step[]; meta: { dtag?: string; dtitle?: string; hotel?: { name: string; en: string; q: string; note: string } | null };
  dayNo?: number; date?: string; img?: string; imgAlt?: string;
}

const CHAPS: Chap[] = [
  { id: "coldopen", key: "co", label: "開場", anchor: "mp-s-hero", ...CO },
  { id: "plan-d", key: "pd", label: "Plan D", anchor: "mp-s-planb", ...PB },
  { id: "day1", key: "d1", label: "Day 1", anchor: "mp-s-day1", dayNo: 1, date: "12/20（日）", img: "day1", imgAlt: "Day 1 行程海報", ...D1 },
  { id: "day2", key: "d2", label: "Day 2", anchor: "mp-s-day2", dayNo: 2, date: "12/21（一）", img: "day2", imgAlt: "Day 2 行程海報", ...D2 },
  { id: "day3", key: "d3", label: "Day 3", anchor: "mp-s-day3", dayNo: 3, date: "12/22（二）", img: "day3", imgAlt: "Day 3 行程海報", ...D3 },
  { id: "day4", key: "d4", label: "Day 4", anchor: "mp-s-day4", dayNo: 4, date: "12/23（三）", img: "day4", imgAlt: "Day 4 行程海報", ...D4 },
  { id: "day5", key: "d5", label: "Day 5", anchor: "mp-s-day5", dayNo: 5, date: "12/24（四）", img: "day5", imgAlt: "Day 5 行程海報", ...D5 },
  { id: "must-know", key: "mk", label: "出發前", anchor: "mp-s-know", ...MK },
];

/** 口播段落（唯一真相源＝各章 steps 長度）；每章第一步指向章節錨點。 */
const SEGMENTS = CHAPS.flatMap(c =>
  c.steps.map((_, i) => ({ id: c.id, label: c.label, step: i + 1, cardId: i === 0 ? c.anchor : `mp-c-${c.key}-${i + 1}` })))
  // 手機版不顯示「路線一覽／航班租車」與 Plan D 決議章（網頁版仍保留），對應口播一併略過
  .filter(s => !(s.id === "coldopen" && s.step >= 2) && s.id !== "plan-d");

const CHAPTER_GROUPS = (() => {
  const gs: { label: string; start: number; end: number }[] = [];
  SEGMENTS.forEach((s, i) => {
    const last = gs[gs.length - 1];
    if (last && last.label === s.label) last.end = i; else gs.push({ label: s.label, start: i, end: i });
  });
  return gs;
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

interface Props { baseUrl: string; }

/** 單張步驟卡片：依 kind 渲染。 */
function StepCard({ id, st, extraImg, baseUrl }: { id: string; st: Step; extraImg?: string; baseUrl: string }) {
  const maps: MapRef[] = st.maps ?? [];
  return (
    <div id={id} className="mp-card">
      {extraImg && <img src={`${baseUrl}images-mobile/${extraImg}.jpg`} alt="" className="mp-card-img mp-card-img--crop" />}
      <div className="mp-card-title mp-card-title--row">
        <span>{st.tag}</span>
        {maps.length === 1 && <MapBtn q={maps[0]![1]} />}
      </div>
      {st.kind === "hero" && (<>
        <div className="mp-highlight">{st.title.join("")}</div>
        <div className="mp-muted">{st.sub}</div>
        <div className="mp-tags-row">{st.chips.map(c => <span key={c} className="mp-tag-chip">{c}</span>)}</div>
      </>)}
      {st.kind === "route" && (<>
        <div className="mp-row-between mp-vcenter" style={{ padding: "12px 0", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
          <div className="mp-flight-node"><div className="mp-flight-airport">{st.a[0]}</div><div className="mp-flight-time">{st.a[1]}</div></div>
          <div className="mp-flight-mid">{st.mid} →</div>
          <div className="mp-flight-node" style={{ textAlign: "right" }}><div className="mp-flight-airport">{st.b[0]}</div><div className="mp-flight-time">{st.b[1]}</div></div>
        </div>
        <div className="mp-muted">{st.note}</div>
      </>)}
      {st.kind === "list" && (<>
        <div className="mp-highlight">{st.title}</div>
        {st.items.map(([a, b], i) => (
          <div key={i} className="mp-list-item mp-hz-row"><span className="mp-hz-a">{a}</span><span className="mp-hz-b">{b}</span></div>
        ))}
      </>)}
      {st.kind === "stat" && (<>
        <div className="mp-bignum">{st.big}</div>
        <div className="mp-highlight">{st.title}</div>
        <div className="mp-muted">{st.sub}</div>
        {st.extra?.map((e, i) => <div key={i} className="mp-list-item mp-hz-b">{e}</div>)}
      </>)}
      {st.kind === "trail" && (<>
        <div className="mp-highlight">{st.title}</div>
        <div className="mp-muted">{st.sub}</div>
        <TrailChart st={st} />
      </>)}
      {st.kind === "cards" && (<>
        <div className="mp-highlight">{st.title}</div>
        {st.cards.map(([ic, t, d], i) => (
          <div key={i} className="mp-list-item mp-hz-row"><span className="mp-hz-ic">{ic}</span>
            <span className="mp-hz-b"><strong>{t}</strong><br /><span className="mp-muted">{d}</span></span></div>
        ))}
      </>)}
      {maps.length > 1 && (
        <div className="mp-tags-row">
          {maps.map(([l, q]) => (
            <a key={l} className="mp-tag-chip mp-tag-chip--map" target="_blank" rel="noopener noreferrer"
               href={`https://maps.google.com/?q=${encodeURIComponent(q)}`}>📍 {l}</a>
          ))}
        </div>
      )}
    </div>
  );
}


interface Props { baseUrl: string; }

/** 手機版主頁：Hero → 開場卡 → 每日 → 出發前必知 → 頁尾 PDF／地圖／圖片來源。 */
export function MobilePage({ baseUrl }: Props) {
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

  const isLineBrowser = navigator.userAgent.indexOf("Line/") > -1;

  return (
    <div className="mp-root">
      {isLineBrowser && (
        <div className="mp-line-banner">請點右上角<strong> ··· </strong>→<strong> 在瀏覽器中開啟 </strong>以獲得最佳體驗</div>
      )}

      {/* ── Hero：海報等比例，文字接在圖下方 ── */}
      <div id="mp-s-hero" className="mp-hero mp-hero--poster">
        <img className="mp-hero-img" src={`${baseUrl}images-mobile/cover.jpg`} alt="仙台・裏磐梯滑雪 Plan D" />
        <div className="mp-hero-text mp-hero-text--below">
          <div className="mp-hero-sub">最終決議・住進五色之森</div>
          <div className="mp-hero-dates">2026 / 12 / 20 &nbsp;—&nbsp; 12 / 24</div>
          <div className="mp-hero-badges">
            <span className="mp-badge">5 天 4 夜</span>
            <span className="mp-badge">仙台 · 裏磐梯</span>
          </div>
          <div className="mp-hero-live">
            <div className="mp-hero-live-tag">雪況・即時資訊</div>
            <div className="mp-hero-live-row">
              {LIVE_LINKS.map(l => (
                <a key={l.href} className="mp-hero-live-btn" href={l.href} target="_blank" rel="noopener noreferrer">
                  <span className="mp-hero-live-icon">{l.icon}</span>
                  <span>{l.short}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="mp-scroll-hint">▼ 滑動查看行程</div>
        </div>
      </div>

      {/* ── 線上買票 ── */}
      <section id="mp-s-ticket" className="mp-day">
        <div className="mp-day-header"><span className="mp-day-tag">TICKET</span><span className="mp-day-date">線上買票・價格以官網為準</span></div>
        <div className="mp-card" style={{ width: "100%", margin: 0 }}>
          <div className="mp-card-title">🎫 貓魔北區（大人）</div>
          <div style={{ fontSize: 13, lineHeight: 1.7 }}>
            雪友特惠 1 日券 <b>¥4,400</b>（中高生 ¥3,200／小學 ¥2,100）：12/14–12/25 任選 1 天，限官網網購，現場不賣；比 WEB 1 日券 ¥5,900 省 ¥1,500、比現場 ¥6,500 省 ¥2,100。12/21–23 在可用期間內，12/25 前要買。另需 IC 卡押金 ¥500。
          </div>
          <div className="mp-tags-row" style={{ marginTop: 8 }}>
            {TICKET_LINKS.map(t => (
              <a key={t.href} className="mp-tag-chip mp-tag-chip--map" target="_blank" rel="noopener noreferrer" href={t.href}>🎫 {t.label}</a>
            ))}
          </div>
        </div>
      </section>

      {/* ── 每日路線圖 ── */}
      <section id="mp-s-map" className="mp-day">
        <div className="mp-day-header"><span className="mp-day-tag">MAP</span><span className="mp-day-date">每日路線圖・點按鈕開 Google Maps</span></div>
        <a className="mp-card" style={{ width: "100%", margin: 0, display: "block" }} href={`${baseUrl}images/map.jpg`} target="_blank" rel="noopener noreferrer">
          <div className="mp-card-title">🗺️ 旅遊地圖（示意圖・點擊放大）</div>
          <img src={`${baseUrl}images-mobile/map.jpg`} alt="Plan D 旅遊地圖" style={{ width: "100%", height: "auto", display: "block", borderRadius: 8 }} />
          <div style={{ fontSize: 11, opacity: 0.6, marginTop: 6 }}>AI 生成示意圖，位置與比例僅供參考；實際路線請看下方互動路線圖。</div>
        </a>
        <div className="mp-card" style={{ width: "100%", margin: 0 }}><RouteMap days={ROUTE_DAYS} /></div>
      </section>

      {/* ── Day 1–5 ── */}
      {CHAPS.filter(c => c.dayNo).map(c => (
        <section key={c.id} id={c.anchor} className="mp-day">
          <img src={`${baseUrl}images-mobile/${c.img}.jpg`} alt={c.imgAlt} className="mp-day-cover" />
          <div className="mp-day-header">
            <span className="mp-day-tag">Day {c.dayNo}</span>
            <span className="mp-day-date">{c.date}・{c.meta.dtitle}</span>
          </div>
          {c.steps.map((st, i) => (
            <StepCard key={i} id={`mp-c-${c.key}-${i + 1}`} st={st} baseUrl={baseUrl}
              extraImg={c.id === "day4" && i === 3 ? "kori" : c.id === "day5" && i === 2 ? "gyutan" : c.id === "day3" && i === 1 ? "grandeco" : c.id === "day3" && i === 2 ? "nekoma" : undefined} />
          ))}
          {c.meta.hotel && (
            <div id={`mp-c-${c.key}-hotel`} className="mp-card">
              <div className="mp-card-title mp-card-title--row">
                <span>🏨 今晚住宿</span>
                <MapBtn q={c.meta.hotel.q} />
              </div>
              <div className="mp-hotel">{c.meta.hotel.name}</div>
              <div className="mp-hotel-info-row">{c.meta.hotel.en}</div>
              <div className="mp-muted">{c.meta.hotel.note}</div>
            </div>
          )}
        </section>
      ))}

      {/* ── 出發前必知 ── */}
      <section id="mp-s-know" className="mp-day">
        <div className="mp-day-header"><span className="mp-day-tag">出發前</span><span className="mp-day-date">必知</span></div>
        {CHAPS[CHAPS.length - 1]!.steps.map((st, i) => <StepCard key={i} id={`mp-c-mk-${i + 1}`} st={st} baseUrl={baseUrl} />)}
      </section>

      <div className="mp-footer">Plan D 準備好了，雪道一開就出發。</div>

      <div className="mp-pdf-section">
        <a href={`${baseUrl}${PDF_FILE}`} download={PDF_FILE} className="mp-pdf-btn">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z"/></svg>
          下載 Plan D 行程 PDF
        </a>
        <div className="mp-card" style={{ width: "100%", margin: 0 }}>
          <div className="mp-card-title">🌐 雪場官網・雪況</div>
          <div className="mp-tags-row">
            {RESORT_LINKS.map(([l, u]) => (
              <a key={u} className="mp-tag-chip mp-tag-chip--map" target="_blank" rel="noopener noreferrer" href={u}>🌐 {l}</a>
            ))}
          </div>
        </div>
        <div className="mp-card" style={{ width: "100%", margin: 0 }}>
          <div className="mp-card-title">📍 地圖導航</div>
          <div className="mp-tags-row">
            {MAPS.map(([l, q]) => (
              <a key={l} className="mp-tag-chip mp-tag-chip--map" target="_blank" rel="noopener noreferrer"
                 href={`https://maps.google.com/?q=${encodeURIComponent(q)}`}>📍 {l}</a>
            ))}
          </div>
        </div>
        <div className="mp-credits">
          圖片來源：Wikimedia Commons<br />
          {Object.entries(CREDITS).map(([k, v]) => <div key={k}>{k.replace(".jpg", "")}：{v.replace(" · Wikimedia Commons", "")}</div>)}
        </div>
        <div className="mp-pdf-date">2026 / 12 / 20 ~ 2026 / 12 / 24</div>
      </div>

      <MobileAudioFab baseUrl={baseUrl} onLock={v => { scrollLockedRef.current = v; }} />
    </div>
  );
}
