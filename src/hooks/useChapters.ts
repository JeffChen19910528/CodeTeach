import { useEffect, useState } from "react";
import { loadChapters } from "../content";
import type { Chapter } from "../content/types";
import type { LanguageId } from "../engines/types";
import { subscribeContentUpdates } from "../services/contentUpdater";

/** 載入指定語言的章節；載入中回傳 null。回傳值的參考在內容未變時保持穩定。 */
export function useChapters(lang: LanguageId): Chapter[] | null {
  const [state, setState] = useState<{ lang: LanguageId; chapters: Chapter[] } | null>(null);

  useEffect(() => {
    let active = true;
    const load = () =>
      loadChapters(lang)
        .catch(() => [])
        .then((chapters) => {
          if (active) setState({ lang, chapters });
        });
    void load();
    const unsubscribe = subscribeContentUpdates(() => void load());
    return () => {
      active = false;
      unsubscribe();
    };
  }, [lang]);

  return state?.lang === lang ? state.chapters : null;
}
