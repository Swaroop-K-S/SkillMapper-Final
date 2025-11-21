'use client';

import Editor, { EditorProps, OnChange, OnMount } from "@monaco-editor/react";
import dracula from 'monaco-themes/themes/Dracula.json';

const proEditorOptions: EditorProps["options"] = {
  fontFamily: "'Fira Code', 'Cascadia Code', Consolas, 'Courier New', monospace",
  fontLigatures: true,
  minimap: {
    enabled: true,
    scale: 0.75,
    renderCharacters: false,
  },
  cursorBlinking: 'smooth',
  cursorSmoothCaretAnimation: 'on',
  smoothScrolling: true,
  scrollBeyondLastLine: false,
  renderLineHighlight: 'all',
  bracketPairColorization: { enabled: true },
  guides: {
    bracketPairs: true,
    indentation: true,
  },
  padding: {
    top: 16,
  },
  automaticLayout: true, 
  wordWrap: 'on',
  'semanticHighlighting.enabled': true,
};

interface CodeEditorProps {
  theme: string;
  language: string;
  value: string;
  onChange?: OnChange;
}

export default function CodeEditor({ theme, language, value, onChange }: CodeEditorProps) {

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    monaco.editor.defineTheme('dracula', dracula as any);

    // Configure typescript options to allow JSX
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
        jsx: monaco.languages.typescript.JsxEmit.React,
        allowNonTsExtensions: true,
        target: monaco.languages.typescript.ScriptTarget.Latest,
    });
  }

  return (
    <Editor
      height="100%"
      language={language}
      value={value}
      theme={theme}
      options={proEditorOptions}
      onMount={handleEditorDidMount}
      onChange={onChange}
    />
  );
}
