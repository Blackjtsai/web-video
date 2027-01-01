// ============================================================
// 檔案名稱：App.tsx
// 中文名稱：應用程式入口
// 功能說明：網頁版（照片＋時間軸＋口播）與手機版（?layout=mobile）切換
// 所屬模組：src
// 建立日期：2027-01-01
// 修改日期：2027-01-01
// 開發者　：Claude
// ============================================================
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/animations.css";

import { useCallback, useEffect, useRef, useState } from "react";
import { AutoStartGate } from "./components/AutoStartGate";
import { AutoToggle } from "./components/AutoToggle";
import { MobilePage } from "./components/MobilePage";
import { ProgressBar } from "./components/ProgressBar";
import { SplitEnding } from "./components/SplitEnding";
import { Stage } from "./components/Stage";
import { useAudioPlayer } from "./hooks/useAudioPlayer";
import { useAutoMode } from "./hooks/useAutoMode";
import { useStepper } from "./hooks/useStepper";
import { CHAPTERS } from "./registry/chapters";

const base = import.meta.env.BASE_URL;

const params = new URLSearchParams(window.location.search);
const isMobileMode = params.get("layout") === "mobile";

/** 口播長度估算（音頻缺失時 Auto 模式的備案）。 */
function estimateMs(text: string): number {
  if (!text) return 1500;
  return Math.max(1500, text.length * 250);
}

/** 網頁版簡報主體。 */
function Presentation() {
  const stepper = useStepper(CHAPTERS);
  const ch = CHAPTERS[stepper.cursor.chapter]!;
  const Cmp = ch.Component;
  const stepText = ch.narrations[stepper.cursor.step] ?? "";
  const { mode, cycleMode, autoStarted, setAutoStarted } = useAutoMode();

  const [showEnding, setShowEnding] = useState(false);
  const stepperRef = useRef(stepper);
  stepperRef.current = stepper;
  const showEndingRef = useRef(showEnding);
  showEndingRef.current = showEnding;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (showEndingRef.current) { setShowEnding(false); return; }
        stepperRef.current.prev();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (showEndingRef.current) return;
        const { cursor } = stepperRef.current;
        const isLast =
          cursor.chapter === CHAPTERS.length - 1 &&
          cursor.step === CHAPTERS[cursor.chapter]!.narrations.length - 1;
        if (isLast) { setShowEnding(true); return; }
        stepperRef.current.next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const audioSrc =
    mode === "manual" || stepText === ""
      ? null
      : `${base}audio/${ch.id}/${stepper.cursor.step + 1}.mp3`;
  const onAutoAdvance = useCallback(() => stepper.next(), [stepper]);

  useAudioPlayer({
    src: audioSrc, mode, trailMs: 200,
    estimateFallbackMs: estimateMs(stepText), onAutoAdvance, autoStarted,
  });

  return (
    <>
      <AutoStartGate visible={mode === "auto" && !autoStarted} onStart={() => setAutoStarted(true)} />
      <Stage onAdvance={stepper.next}>
        <div key={ch.id} className="scene">
          <Cmp step={stepper.cursor.step} />
        </div>
        {showEnding && <SplitEnding baseUrl={base} />}
      </Stage>
      <ProgressBar chapters={CHAPTERS} cursor={stepper.cursor} onJumpChapter={stepper.jumpToChapter} githubUrl={null} />
      <AutoToggle mode={mode} onCycle={cycleMode} />
    </>
  );
}

/** 依網址參數切換手機版或網頁版。 */
export default function App() {
  if (isMobileMode) return <MobilePage baseUrl={base} />;
  return <Presentation />;
}
