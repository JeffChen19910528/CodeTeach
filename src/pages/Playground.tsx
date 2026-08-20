import { useState } from "react";
import { useTranslation } from "react-i18next";
import CodeEditor from "../components/CodeEditor";
import OutputPanel from "../components/OutputPanel";
import { runCode } from "../engines/runner";
import type { LanguageId, RunResult } from "../engines/types";
import { LANGUAGE_IDS, LANGUAGE_MAP } from "../languages";

export default function Playground() {
  const { t } = useTranslation();
  const [selectedLang, setSelectedLang] = useState<LanguageId>("python");
  const [code, setCode] = useState(LANGUAGE_MAP["python"].defaultCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  function switchLang(lang: LanguageId) {
    setSelectedLang(lang);
    setCode(LANGUAGE_MAP[lang].defaultCode);
    setResult(null);
  }

  async function handleRun() {
    setIsRunning(true);
    setResult(null);
    try {
      const res = await runCode(selectedLang, code);
      setResult(res);
    } catch (e) {
      setResult({ output: "", error: String(e) });
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-49px)]">
      {/* 語言選擇列 */}
      <div className="flex items-center gap-1 px-4 py-2 bg-gray-900 border-b border-gray-800 overflow-x-auto">
        {LANGUAGE_IDS.map((lang) => (
          <button
            key={lang}
            onClick={() => switchLang(lang)}
            className={`text-xs px-3 py-1 rounded whitespace-nowrap transition-colors ${
              selectedLang === lang
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
            }`}
          >
            {t(`languages.${lang}`)}
          </button>
        ))}
        <div className="ml-auto flex gap-2 shrink-0">
          <button
            onClick={() => setCode(LANGUAGE_MAP[selectedLang].defaultCode)}
            className="text-xs px-3 py-1 border border-gray-700 rounded text-gray-400 hover:border-gray-500"
          >
            {t("lesson.reset")}
          </button>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="text-xs px-4 py-1 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white rounded font-medium"
          >
            ▶ {t("lesson.run")}
          </button>
        </div>
      </div>

      {/* 編輯器 */}
      <div className="flex-1 overflow-hidden">
        <CodeEditor lang={selectedLang} value={code} onChange={setCode} />
      </div>

      {/* 輸出 */}
      <div className="h-44 shrink-0 border-t border-gray-800">
        <OutputPanel result={result} isRunning={isRunning} lang={selectedLang} />
      </div>
    </div>
  );
}
