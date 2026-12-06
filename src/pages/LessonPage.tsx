import { useParams, useNavigate, Navigate } from "react-router-dom";
import { useState, useEffect, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import Sidebar from "../components/Sidebar";
import LessonContent from "../components/LessonContent";
import CodeEditor from "../components/CodeEditor";
import OutputPanel from "../components/OutputPanel";
import ExercisePanel from "../components/ExercisePanel";
import { useChapters } from "../hooks/useChapters";
import { useCodeRunner } from "../hooks/useCodeRunner";
import { isLanguageId } from "../languages";
import type { LanguageId } from "../engines/types";

export default function LessonPage() {
  const { lang } = useParams<{ lang: string }>();
  if (!isLanguageId(lang)) return <Navigate to="/" replace />;
  return <LanguageLessons key={lang} lang={lang} />;
}

function LanguageLessons({ lang }: { lang: LanguageId }) {
  const { chapterId, lessonId } = useParams<{ chapterId?: string; lessonId?: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const chapters = useChapters(lang);

  // 只在章節改變時建立一次扁平清單與索引，查找目前課程為 O(1)
  const { allLessons, indexByKey } = useMemo(() => {
    const allLessons = (chapters ?? []).flatMap((ch) =>
      ch.lessons.map((lesson) => ({ chapterId: ch.id, lesson }))
    );
    const indexByKey = new Map(
      allLessons.map((item, i) => [`${item.chapterId}/${item.lesson.id}`, i])
    );
    return { allLessons, indexByKey };
  }, [chapters]);

  const currentIndex = indexByKey.get(`${chapterId}/${lessonId}`) ?? -1;
  const currentItem = allLessons[currentIndex] ?? allLessons[0];
  const lessonKey = currentItem ? `${currentItem.chapterId}/${currentItem.lesson.id}` : "";

  // 草稿以課程為鍵：切換課程時自然回到該課的預設程式碼
  const [draft, setDraft] = useState<{ key: string; code: string } | null>(null);
  const code = draft?.key === lessonKey ? draft.code : currentItem?.lesson.defaultCode ?? "";
  const setCode = (value: string) => setDraft({ key: lessonKey, code: value });

  const { result, isRunning, run } = useCodeRunner(lessonKey);
  const [outputHeight, setOutputHeight] = useState(160);
  const dragRef = useRef<{ startY: number; startHeight: number } | null>(null);

  function handleDragStart(e: React.MouseEvent) {
    dragRef.current = { startY: e.clientY, startHeight: outputHeight };
    document.body.style.cursor = "ns-resize";
    document.body.style.userSelect = "none";

    function onMove(ev: MouseEvent) {
      if (!dragRef.current) return;
      const delta = dragRef.current.startY - ev.clientY;
      const next = Math.min(600, Math.max(80, dragRef.current.startHeight + delta));
      setOutputHeight(next);
    }

    function onUp() {
      dragRef.current = null;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  useEffect(() => {
    if ((!chapterId || !lessonId) && lessonKey) {
      navigate(`/learn/${lang}/${lessonKey}`, { replace: true });
    }
  }, [lang, chapterId, lessonId, lessonKey, navigate]);

  function navigate_lesson(direction: -1 | 1) {
    const target = allLessons[currentIndex + direction];
    if (target) navigate(`/learn/${lang}/${target.chapterId}/${target.lesson.id}`);
  }

  if (!chapters) {
    return <div className="flex justify-center text-gray-500 pt-20">載入中… / Loading…</div>;
  }

  if (!currentItem) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 pt-20">
        找不到課程內容 / Lesson not found
      </div>
    );
  }

  const lesson = currentItem.lesson;

  return (
    <div className="flex h-[calc(100vh-49px)]">
      <Sidebar chapters={chapters} />

      <div className="flex flex-1 overflow-hidden">
        {/* 左：教學說明 */}
        <div className="w-80 shrink-0 flex flex-col border-r border-gray-800 overflow-hidden">
          <LessonContent lesson={lesson} />
          {lesson.exercise && (
            <ExercisePanel key={lessonKey} exercise={lesson.exercise} userCode={code} />
          )}
          <div className="flex justify-between px-4 py-3 border-t border-gray-800">
            <button
              onClick={() => navigate_lesson(-1)}
              disabled={currentIndex <= 0}
              className="text-xs px-3 py-1 rounded border border-gray-700 text-gray-400 hover:border-gray-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ◀ {t("lesson.prev")}
            </button>
            <button
              onClick={() => navigate_lesson(1)}
              disabled={currentIndex >= allLessons.length - 1}
              className="text-xs px-3 py-1 rounded border border-gray-700 text-gray-400 hover:border-gray-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {t("lesson.next")} ▶
            </button>
          </div>
        </div>

        {/* 右：編輯器 + 輸出 */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
            <span className="text-xs text-gray-500 font-mono">
              {lang} — {lesson.title["zh-TW"] ?? lesson.title.en}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setCode(lesson.defaultCode)}
                className="text-xs px-3 py-1 border border-gray-700 rounded text-gray-400 hover:border-gray-500"
              >
                {t("lesson.reset")}
              </button>
              <button
                onClick={() => run(lang, code)}
                disabled={isRunning}
                className="text-xs px-4 py-1 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white rounded font-medium transition-colors"
              >
                ▶ {t("lesson.run")}
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            <CodeEditor lang={lang} value={code} onChange={setCode} />
          </div>

          {/* 拖曳調整把手 */}
          <div
            onMouseDown={handleDragStart}
            className="h-1.5 shrink-0 bg-gray-800 hover:bg-blue-600 cursor-ns-resize transition-colors"
            title="拖曳調整輸出視窗高度"
          />

          <div className="shrink-0 border-t border-gray-800" style={{ height: outputHeight }}>
            <OutputPanel result={result} isRunning={isRunning} lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
}
