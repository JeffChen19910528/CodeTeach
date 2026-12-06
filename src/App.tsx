import { lazy, Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { fetchContentUpdates } from "./services/contentUpdater";
import { SettingsProvider } from "./contexts/SettingsContext";

// 編輯器相關頁面延後載入，縮小首頁首包
const LessonPage = lazy(() => import("./pages/LessonPage"));
const Playground = lazy(() => import("./pages/Playground"));

export default function App() {
  useEffect(() => {
    fetchContentUpdates();
  }, []);

  return (
    <SettingsProvider>
      <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<div className="flex justify-center text-gray-500 pt-20">載入中… / Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn/:lang" element={<LessonPage />} />
            <Route path="/learn/:lang/:chapterId/:lessonId" element={<LessonPage />} />
            <Route path="/playground" element={<Playground />} />
          </Routes>
          </Suspense>
        </main>
      </div>
    </SettingsProvider>
  );
}
