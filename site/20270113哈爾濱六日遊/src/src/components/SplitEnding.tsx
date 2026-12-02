// ============================================================
// 檔案名稱：SplitEnding.tsx
// 中文名稱：結尾資源面板
// 功能說明：網頁版最後一步 ↓ 彈出：PDF 下載、住宿聯絡、地圖導航
// 所屬模組：components
// 建立日期：2026-12-02
// 修改日期：2026-12-02
// 開發者　：Claude
// ============================================================
import "./SplitEnding.css";

interface Props { baseUrl: string; }

/** 單一地圖連結 pill。 */
function MapLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="se-map-link" href={href} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
      {label}
    </a>
  );
}

export const PDF_FILE = "哈爾濱北京冰雪旅遊規劃書.pdf";

export const MAPS: [string, string][] = [
  ["瀾亭水匯", "Harbin Lanting Shuihui Qunli 5th Avenue"],
  ["哈爾濱亞朵", "Atour Hotel Harbin Convention Center Hongqi Street"],
  ["中央大街", "Zhongyang Street Harbin"],
  ["聖索菲亞大教堂", "Saint Sophia Cathedral Harbin"],
  ["冰雪大世界", "Harbin Ice and Snow World"],
  ["伏爾加莊園", "Volga Manor Harbin"],
  ["中華巴洛克街區", "Chinese Baroque Historic Block Harbin"],
  ["亞布力陽光度假村", "Yabuli Sunshine Resort"],
  ["哈爾濱西站", "Harbin West Railway Station"],
  ["道里菜市場", "Daoli Vegetable Market Harbin"],
  ["秋林里道斯", "Qiulin Lidaosi Harbin"],
  ["北京朝陽站", "Beijing Chaoyang Railway Station"],
  ["北京華美達機場酒店", "Ramada by Wyndham Beijing Airport"],
];

/** 結尾面板：左封面 END、右資源。 */
export function SplitEnding({ baseUrl }: Props) {
  return (
    <div className="se-root">
      <div className="se-left">
        <img className="se-bg-img" src={`${baseUrl}images/cover.jpg`} alt="" />
        <div className="se-bg-gradient" />
        <div className="se-left-content">
          <div className="se-end-tag">END</div>
          <div className="se-end-title">冰城，我們來了。</div>
          <div className="se-end-date">2027 · 01 · 13 — 18</div>
        </div>
      </div>
      <div className="se-right">
        <div className="se-right-content">
          <div className="se-block">
            <div className="se-block-label">行程手冊</div>
            <a className="se-pdf-btn" href={`${baseUrl}${PDF_FILE}`} download={PDF_FILE}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z"/>
              </svg>
              下載行程規劃書 PDF
            </a>
          </div>
          <div className="se-block">
            <div className="se-block-label">住宿聯絡</div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">瀾亭水匯（群力第五大道店）</div>
              <div className="se-hotel-phone">01/13 · 道里區群力第五大道 C4 棟 01 號</div>
            </div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">哈爾濱會展中心地鐵站紅旗大街亞朵飯店</div>
              <div className="se-hotel-phone">01/14–01/17 連住 3 晚 · 南崗區紅旗大街 248 號</div>
            </div>
            <div className="se-hotel-card">
              <div className="se-hotel-name">北京首都機場華美達酒店</div>
              <div className="se-hotel-phone">01/17 · 順義區天竺府前一街 13 號</div>
            </div>
          </div>
          <div className="se-block">
            <div className="se-block-label">地圖導航</div>
            <div className="se-maps">
              {MAPS.map(([label, q]) => (
                <MapLink key={label} href={`https://maps.google.com/?q=${encodeURIComponent(q)}`} label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
