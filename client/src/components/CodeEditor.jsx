import React, { useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { LANGUAGE_VERSIONS, CODE_SNIPPETS } from '../constants.js';
import { executeCode } from "../api.js";
import { useCollaborativeEditor } from "../hooks/index.js";

export const CodeEditor = () => {
  const editorRef = useRef();
  const decorationRef = useRef([]);
  const isRemoteSelectionRef = useRef(false);

  const [value, setValue] = useState(CODE_SNIPPETS['cpp']);
  const [language, setLanguage] = useState('cpp');
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const groupId = 123456789;

  const { sendCodeChange, sendSelectionChange } = useCollaborativeEditor({
    groupId,
    setValue,
    setSelection: (sel) => {
      const editor = editorRef.current;
      if (!editor) return;

      if (sel === null) {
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

      decorationRef.current = editor.deltaDecorations(
        decorationRef.current,
        [
          {
            range,
            options: {
              className: 'remote-selection',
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
      decorationRef.current = editor.deltaDecorations(decorationRef.current, []);
      sendSelectionChange(null);
    });

    editor.onDidChangeCursorSelection((e) => {
      if (isRemoteSelectionRef.current) {
        isRemoteSelectionRef.current = false;
        return;
      }

      const sel = e.selection;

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
      setOutput(response.output || JSON.stringify(response, null, 2));
    } catch (error) {
      console.error(error);
      setOutput("Error running code");
    }
  };

  return (
    <div>
      <div className='p-4'>
        {/* Code editor section */}
        <Editor
          height="75vh"
          defaultLanguage={language}
          defaultValue={CODE_SNIPPETS[language]}
          theme="vs-dark"
          onMount={onMount}
          value={value}
          onChange={handleChange}
        />

        {/* Input section */}
        <textarea
          placeholder="Enter your input here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 mt-4"
          rows="3"
        />

        {/* Run code button */}
        <div className='p-2 mt-4 cursor-pointer border-2 border-amber-400 rounded-2xl text-amber-50 text-center
          hover:bg-amber-200 transition-colors duration-200 w-fit'>
          <button onClick={handleRun} className='text-black'>Run Code</button>
        </div>

        {/* Output section */}
        <div className="bg-gray-900 text-white p-4 rounded-md mt-4">
          <h2 className="font-bold mb-2">Output:</h2>
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      </div>
    </div>
  );
}
