繁體中文 | [English](README.en.md)

# CodeTeach — Interactive Programming Teaching Platform

A cross-platform desktop teaching application built with **Tauri 2.0 + React + TypeScript**, supporting Windows / macOS / Linux.

Inspired by W3Schools: left-side lesson content + right-side live code editor + instant output, with Chinese/English content switching.

---

## Quick Start

### Windows

Double-click **`start.bat`** to automatically install dependencies and open the browser.

- First run auto-installs packages (takes 1–2 minutes)
- Browser URL: **http://localhost:1420**
- Press any key to stop the server and close the window

### macOS / Linux

```bash
chmod +x start.sh
./start.sh
```

Or manually:

```bash
npm install   # first time only
npm run dev
```

Then open your browser at **http://localhost:1420**

---

## Supported Languages (TIOBE 2026 Top 10)

All languages run **without any compiler or runtime installation** on the user's machine.

| # | Language | Execution | Network | Built-in Lessons | Online Extension |
|---|----------|-----------|---------|-----------------|-----------------|
| 1 | Python | WebAssembly (Pyodide) | First load | 27 lessons | ✅ |
| 2 | C | Wandbox Cloud API | ✅ | 21 lessons | ✅ |
| 3 | Java | Wandbox Cloud API | ✅ | 26 lessons | ✅ |
| 4 | C++ | Wandbox Cloud API | ✅ | 26 lessons | ✅ |
| 5 | C# | Wandbox Cloud API | ✅ | 26 lessons | ✅ |
| 6 | JavaScript | Native browser execution | ❌ Fully offline | 25 lessons | ✅ |
| 7 | Visual Basic | Wandbox (VB→C# transpile) | ✅ | 18 lessons | ✅ |
| 8 | R | WebAssembly (WebR) | First load | 15 lessons | ✅ |
| 9 | SQL | Wandbox (SQLite) | ✅ | 19 lessons | ✅ |
| 10 | Delphi | Wandbox (Free Pascal) | ✅ | 18 lessons | ✅ |

> **Online Extension**: On startup, if a network connection is detected, the app automatically fetches `content-updates.json` from GitHub, adding advanced lessons, algorithm implementations, classic textbook examples, etc. Cached for 24 hours.

---

## Lesson Structure

### Built-in Static Lessons (offline)

| Chapter | Description | Languages |
|---------|-------------|-----------|
| Introduction | Hello World, syntax, variables & data types | All |
| Operators | Arithmetic, comparison, logical | All |
| Control Flow | if/else, switch, conditionals | All |
| Loops | for, while, break/continue | All |
| Functions | Definition, parameters, return values, recursion | All |
| Arrays/Collections | Arrays, lists, dictionaries (language-dependent) | All |
| Object-Oriented | Classes, constructors, inheritance, encapsulation | All |
| **LeetCode Classics** | Two Sum, Valid Parentheses, Max Subarray, Climbing Stairs | All except R & SQL |
| **Classic Algorithms** | Tower of Hanoi (recursion), Rat in a Maze (backtracking), N-Queens (backtracking) | All |
| **Design Patterns** | Factory Pattern, Singleton Pattern, Observer Pattern | Python / JS / Java / C++ / C# |
| **SQL Algorithm Problems** | Find duplicates, Nth highest salary, window ranking, running total, pivot, recursive CTE, gaps & islands | SQL |
| **Practical Cases** | 5 real-world mini-projects per language (BMI calculator, shopping cart, grade statistics, password generator, etc.) | All |

### Online Extended Lessons (auto-loaded with network)

| Chapter Type | Content |
|-------------|---------|
| Exception Handling | try/catch, custom exceptions, context manager |
| Advanced Features | Generators, decorators, comprehensions, lambda |
| Data Structures | Linked list, stack, queue, HashMap |
| Algorithm Implementation | Quicksort, merge sort, binary search, BFS/DFS |
| Dynamic Programming | Knapsack, LCS, coin change, LIS |
| Statistics & Simulation (R) | apply family, Monte Carlo simulation |
| Interview Problems (JS/C#) | Two Pointers, Sliding Window, Prefix Sum |

---

## Dynamic Lesson Update Flow

```
App starts
    ↓
Network available?
    ├── No  → Use built-in static lessons (fully functional)
    └── Yes → Is cache within 24 hours?
                ├── Yes → Use cached content
                └── No  → Fetch content-updates.json from GitHub
                          → Merge into static lessons → Cache 24h
```

**Adding lesson content**: Edit `content-updates.json` in the project root, commit, and push to GitHub. Users will automatically receive the update on next launch.

---

## Development Requirements

- **Node.js** 18+ (required)
- **Rust** + Cargo — only needed when packaging as a desktop `.exe` ([install rustup](https://rustup.rs))
- Windows: **Microsoft C++ Build Tools** required for packaging
- macOS: Xcode Command Line Tools required (`xcode-select --install`)

---

## Development Commands

```bash
# Install dependencies
npm install

# Start dev server (browser mode, no Rust needed)
npm run dev

# Run all unit tests (7 test files, 170 tests total)
npx vitest run

# Run a single test file
npx vitest run src/test/transpiler.test.ts

# Test watch mode (during development)
npm run test:watch

# Desktop app dev mode (requires Rust)
npm run tauri dev

# Build desktop app (requires Rust)
npm run tauri build
```

### Test Coverage

| Test File | Coverage | Tests |
|-----------|----------|-------|
| `runner.test.ts` | JavaScript engine (console.log/error, syntax/runtime errors), SQL mock, C/Java/C++/C#/VB/Delphi mocks | 21 |
| `transpiler.test.ts` | `preprocessJava`, `preprocessSQL`, `mapType`, `transpileParams`, `transpileExpr`, `transpileVBtoCS` integration | 50 |
| `content.test.ts` | All 10 languages lesson structure (chapters, lessons, bilingual titles/content, defaultCode) | 51 |
| `i18n.test.ts` | localStorage language switching, zh-TW.json / en.json structure validation | 7 |
| `contentUpdater.test.ts` | `mergeChapters`, `getDynamicChapters` cache logic, `fetchContentUpdates` offline/update behavior | 15 |
| `settings.test.ts` | Default values, color format, localStorage persistence, output panel height clamping | 17 |
| `security.test.ts` | External content validation, resource limits, worker timeout, performance regressions (ReDoS / merge complexity) | 9 |

---

## Project Structure

```
code-teaching/
├── start.bat              Windows one-click launcher
├── start.sh               macOS / Linux one-click launcher
├── content-updates.json   Online extended lessons (auto-updates via GitHub)
├── src/
│   ├── engines/           Execution engines
│   │   ├── types.ts       Language IDs and return type definitions
│   │   ├── runner.ts      Main dispatcher (JS/Pyodide/WebR/Wandbox)
│   │   ├── workerHost.ts  Worker queueing and timeout termination
│   │   ├── *.worker.ts    Isolated JS / Python execution
│   │   ├── limits.ts      Code size, output and timeout limits
│   │   └── pistonRunner.ts  Wandbox API (VB→C# transpiler, SQL preprocessing)
│   ├── services/
│   │   ├── contentUpdater.ts  Dynamic lesson updates (GitHub fetch + localStorage cache)
│   │   └── contentSchema.ts   Validation of external content
│   ├── hooks/             useChapters, useCodeRunner
│   ├── content/           Built-in static lessons (TypeScript, bilingual)
│   │   ├── python/, javascript/, c/, cpp/, java/
│   │   ├── csharp/, visualbasic/, r/, sql/, delphi/
│   │   └── index.ts       loadChapters(lang), lazy-loads per language and merges dynamic content
│   ├── contexts/
│   │   └── SettingsContext.tsx  Global settings (font size, text color, localStorage)
│   ├── components/
│   │   ├── Navbar         Top navigation (language switch + settings button)
│   │   ├── Sidebar        Chapter/lesson navigation
│   │   ├── LessonContent  Markdown lesson display
│   │   ├── CodeEditor     Monaco Editor wrapper (font size from settings)
│   │   ├── OutputPanel    Execution output (font size and color from settings)
│   │   ├── SettingsModal  Settings panel (font size slider + color picker)
│   │   └── ExercisePanel  Exercises (hints and answers)
│   ├── pages/
│   │   ├── Home           Language selection home page
│   │   ├── LessonPage     Main teaching page (output panel height is draggable)
│   │   └── Playground     Free practice sandbox
│   └── test/
│       ├── runner.test.ts          Execution engine (JS edge cases, SQL, cloud language mocks)
│       ├── transpiler.test.ts      Full unit tests for VB→C# transpiler
│       ├── content.test.ts         All language lesson structure completeness
│       ├── i18n.test.ts            Language switching & locale JSON validation
│       ├── contentUpdater.test.ts  mergeChapters, cache, fetchContentUpdates
│       └── settings.test.ts        Default values, localStorage persistence
```

---

## Security and Execution Limits

- JavaScript / Python run in Web Workers with no access to the DOM, localStorage or Tauri IPC
- Timeouts: JavaScript 5s, Python 10s, R 15s, cloud compile 30s; code limit 64K chars, output limit 100K chars
- Production builds apply a Content-Security-Policy (`csp.json`; keep `src-tauri/tauri.conf.json` in sync)
- C / C++ / Java / C# / VB / Delphi / SQL code is sent to the third-party Wandbox service; do not paste secrets

---

## User Settings

Click the **⚙** button in the top-right corner to open the settings panel:

| Setting | Description |
|---------|-------------|
| Editor Font Size | 10–24px, drag slider to adjust Monaco Editor font |
| Output Font Size | 10–24px, drag slider to adjust output panel font |
| Output Text Color | Green / White / Cyan / Yellow |
| Error Text Color | Red / Orange / Pink |

Settings are automatically saved to `localStorage` and persist across restarts.

**Adjusting output panel height**: Drag the divider between the editor and output panel to resize freely between 80–600px.

---

## Routing

| Path | Page |
|------|------|
| `/` | Home (language selection) |
| `/learn/:lang` | Auto-redirect to first lesson |
| `/learn/:lang/:chapterId/:lessonId` | Lesson page |
| `/playground` | Free practice |
