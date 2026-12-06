import "../monacoSetup";
import Editor from "@monaco-editor/react";
import type { LanguageId } from "../engines/types";
import { LANGUAGE_MAP } from "../languages";
import { useSettings } from "../contexts/SettingsContext";

interface Props {
  lang: LanguageId;
  value: string;
  onChange: (value: string) => void;
}

export default function CodeEditor({ lang, value, onChange }: Props) {
  const { settings } = useSettings();

  return (
    <Editor
      height="100%"
      language={LANGUAGE_MAP[lang].monacoLang}
      value={value}
      theme="vs-dark"
      onChange={(v) => onChange(v ?? "")}
      options={{
        fontSize: settings.editorFontSize,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        lineNumbers: "on",
        tabSize: 4,
        wordWrap: "on",
        automaticLayout: true,
      }}
    />
  );
}
