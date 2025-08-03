import React, { useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { LANGUAGE_VERSIONS, CODE_SNIPPETS } from '../constants.js';
import { executeCode } from "../api.js";
import { useCollaborativeEditor } from "../hooks/index.js";

export default function CodeEditor() {
  const editorRef = useRef();
  const decorationRef = useRef([]);
  const isRemoteSelectionRef = useRef(false);

  const [value, setValue] = useState(CODE_SNIPPETS['cpp']);
  const [language, setLanguage] = useState('cpp');
  const groupId = 123456789;

  const { sendCodeChange, sendSelectionChange } = useCollaborativeEditor({
    groupId,
    setValue,
    setSelection: (sel) => {
      const editor = editorRef.current;
      if (!editor) return;

      if (sel === null) {
        // 🔴 Clear decoration
        decorationRef.current = editor.deltaDecorations(decorationRef.current, []);
        return;
      }

      isRemoteSelectionRef.current = true;

      const selection = new monaco.Selection(
        sel.startLineNumber,
        sel.startColumn,
        sel.endLineNumber,
        sel.endColumn
      );

      editor.setSelection(selection);
      editor.revealRangeInCenter(selection);

      const range = new monaco.Range(
        sel.startLineNumber,
        sel.startColumn,
        sel.endLineNumber,
        sel.endColumn
      );

      // 🔵 Add colored selection
      decorationRef.current = editor.deltaDecorations(
        decorationRef.current,
        [
          {
            range,
            options: {
              className: 'remote-selection',
              // afterContentClassName: 'remote-user-label',
              stickiness: monaco.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
            },
          },
        ]
      );
    }
  });

  const onMount = (editor) => {
    editorRef.current = editor;
    editor.focus();

    const model = editor.getModel();
    const lineCount = model.getLineCount();
    const lastLineLength = model.getLineContent(lineCount).length;
    editor.setPosition({ lineNumber: lineCount, column: lastLineLength + 1 });
    editor.revealPositionInCenter({ lineNumber: lineCount, column: lastLineLength + 1 });

    editor.onMouseDown(() => {
      // 🧹 Clear on user interaction
      decorationRef.current = editor.deltaDecorations(decorationRef.current, []);
      sendSelectionChange(null);
    });

    editor.onDidChangeCursorSelection((e) => {
      if (isRemoteSelectionRef.current) {
        isRemoteSelectionRef.current = false;
        return;
      }

      const sel = e.selection;

      // 🧹 Clear selection if no range is selected
      if (sel.isEmpty()) {
        decorationRef.current = editor.deltaDecorations(decorationRef.current, []);
        sendSelectionChange(null);
        return;
      }

      sendSelectionChange({
        startLineNumber: sel.startLineNumber,
        startColumn: sel.startColumn,
        endLineNumber: sel.endLineNumber,
        endColumn: sel.endColumn,
      });
    });
  };

  const handleChange = (val) => {
    setValue(val);
    sendCodeChange(val);
  };

  const handleRun = async () => {
    try {
      const response = await executeCode(language, value);
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  };

  const onSelect = (lang) => {
    setLanguage(lang);
    setValue(CODE_SNIPPETS[lang]);
  };

  return (
    <div className='p-4'>
      <Editor
        height="75vh"
        defaultLanguage={language}
        defaultValue={CODE_SNIPPETS[language]}
        theme="vs-dark"
        onMount={onMount}
        value={value}
        onChange={handleChange}
      />

      <div className='p-2 mt-4 cursor-pointer border-2 border-amber-400 rounded-2xl text-amber-50 text-center w-fit'>
        <button onClick={handleRun}>Run Code</button>
      </div>
    </div>
  );
}