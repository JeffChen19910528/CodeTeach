import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../languages";

export default function Home() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = i18n.language as "zh-TW" | "en";

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">{t("app.title")}</h1>
        <p className="text-gray-400 text-lg">{t("app.subtitle")}</p>
      </div>

      <h2 className="text-xl font-semibold text-gray-300 mb-6">
        {t("app.selectLanguage")}
        <span className="ml-2 text-sm text-gray-500">— TIOBE 2026 Top 10</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {LANGUAGES.map((lang_card) => (
          <button
            key={lang_card.id}
            onClick={() => navigate(`/learn/${lang_card.id}`)}
            className="group relative bg-gray-900 border border-gray-800 rounded-xl p-5 text-left hover:border-gray-600 hover:bg-gray-800 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-3xl">{lang_card.icon}</span>
              <span className="text-xs text-gray-600 bg-gray-800 group-hover:bg-gray-700 px-2 py-1 rounded-full">
                #{lang_card.rank}
              </span>
            </div>
            <div className={`text-lg font-bold bg-gradient-to-r ${lang_card.color} bg-clip-text text-transparent mb-1`}>
              {t(`languages.${lang_card.id}`)}
            </div>
            <div className="text-xs text-gray-500">
              {lang_card.description[lang as "zh-TW" | "en"] ?? lang_card.description.en}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
