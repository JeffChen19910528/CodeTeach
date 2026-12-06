import type { LanguageId } from "./engines/types";

export interface LanguageMeta {
  id: LanguageId;
  rank: number;
  icon: string;
  color: string;
  description: { "zh-TW": string; en: string };
  monacoLang: string;
  /** true = runs natively in the browser (WASM/JS), no network needed */
  offline: boolean;
  /** Wandbox compiler id used for online execution (offline languages omit this) */
  wandboxCompiler?: string;
  defaultCode: string;
}

export const LANGUAGES: LanguageMeta[] = [
  {
    id: "python", rank: 1, icon: "🐍", color: "from-yellow-500 to-yellow-700",
    description: { "zh-TW": "資料科學・AI・自動化", en: "Data Science · AI · Automation" },
    monacoLang: "python", offline: true,
    defaultCode: `print("Hello from Python!")`,
  },
  {
    id: "c", rank: 2, icon: "⚙️", color: "from-blue-500 to-blue-700",
    description: { "zh-TW": "系統程式・嵌入式", en: "Systems · Embedded" },
    monacoLang: "c", offline: false, wandboxCompiler: "gcc-head-c",
    defaultCode: `#include <stdio.h>\nint main() {\n    printf("Hello from C!\\n");\n    return 0;\n}`,
  },
  {
    id: "java", rank: 3, icon: "☕", color: "from-orange-500 to-orange-700",
    description: { "zh-TW": "企業後端・Android", en: "Enterprise · Android" },
    monacoLang: "java", offline: false, wandboxCompiler: "openjdk-jdk-22+36",
    defaultCode: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from Java!");\n    }\n}`,
  },
  {
    id: "cpp", rank: 4, icon: "🔧", color: "from-indigo-500 to-indigo-700",
    description: { "zh-TW": "遊戲開發・高效能", en: "Game Dev · High Performance" },
    monacoLang: "cpp", offline: false, wandboxCompiler: "gcc-head",
    defaultCode: `#include <iostream>\nint main() {\n    std::cout << "Hello from C++!" << std::endl;\n    return 0;\n}`,
  },
  {
    id: "csharp", rank: 5, icon: "🎮", color: "from-purple-500 to-purple-700",
    description: { "zh-TW": "Unity・Windows App", en: "Unity · Windows Apps" },
    monacoLang: "csharp", offline: false, wandboxCompiler: "mono-6.12.0.199",
    defaultCode: `using System;\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello from C#!");\n    }\n}`,
  },
  {
    id: "javascript", rank: 6, icon: "🌐", color: "from-yellow-400 to-yellow-600",
    description: { "zh-TW": "網頁前後端・全端", en: "Web Frontend & Backend" },
    monacoLang: "javascript", offline: true,
    defaultCode: `console.log("Hello from JavaScript!");`,
  },
  {
    id: "visualbasic", rank: 7, icon: "🪟", color: "from-blue-400 to-blue-600",
    description: { "zh-TW": "Windows 應用・Office 自動化", en: "Windows Apps · Office VBA" },
    monacoLang: "vb", offline: false, wandboxCompiler: "mono-6.12.0.199",
    defaultCode: `Module Program\n    Sub Main()\n        Console.WriteLine("Hello from VB!")\n    End Sub\nEnd Module`,
  },
  {
    id: "r", rank: 8, icon: "📊", color: "from-teal-500 to-teal-700",
    description: { "zh-TW": "統計分析・資料視覺化", en: "Statistics · Data Visualization" },
    monacoLang: "r", offline: true,
    defaultCode: `cat("Hello from R!\\n")`,
  },
  {
    id: "sql", rank: 9, icon: "🗄️", color: "from-green-500 to-green-700",
    description: { "zh-TW": "資料庫查詢・數據管理", en: "Database Queries · Data Management" },
    monacoLang: "sql", offline: false, wandboxCompiler: "sqlite-3.46.1",
    defaultCode: `SELECT 'Hello, SQL!' AS message;`,
  },
  {
    id: "delphi", rank: 10, icon: "🏛️", color: "from-red-500 to-red-700",
    description: { "zh-TW": "桌面應用・快速開發", en: "Desktop Apps · RAD" },
    monacoLang: "pascal", offline: false, wandboxCompiler: "fpc-3.2.2",
    defaultCode: `program Hello;\nbegin\n  WriteLn('Hello from Delphi!');\nend.`,
  },
];

export const LANGUAGE_MAP: Record<LanguageId, LanguageMeta> = Object.fromEntries(
  LANGUAGES.map((l) => [l.id, l])
) as Record<LanguageId, LanguageMeta>;

export const LANGUAGE_IDS: LanguageId[] = LANGUAGES.map((l) => l.id);

/** 驗證來自網址等外部輸入的語言代碼 */
export function isLanguageId(value: unknown): value is LanguageId {
  return (LANGUAGE_IDS as unknown[]).includes(value);
}
