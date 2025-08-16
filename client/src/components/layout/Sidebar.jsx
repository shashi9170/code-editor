import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Highlight } from 'prism-react-renderer';

export const HeroSection = () => {
  const [typedCode, setTypedCode] = useState("");
  const [currentLine, setCurrentLine] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

  const codeLines = [
    "// Welcome to CodeCollab - Real-time Collaborative Editor",
    "import React from 'react';",
    "import { Editor } from '@codecollab/core';",
    "import { SocketProvider } from '@codecollab/network';",
    "",
    "function App() {",
    "  return (",
    "    <SocketProvider url=\"wss://api.codecollab.dev\">",
    "      <Editor",
    "        collaborative={true}",
    "        theme=\"dark\"",
    "        language=\"javascript\"",
    "        onSave={(code) => console.log('Code saved!')}",
    "      />",
    "    </SocketProvider>",
    "  );",
    "}",
    "",
    "export default App;"
  ];

  // Blinking cursor effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Code typing animation
  useEffect(() => {
    if (currentLine < codeLines.length) {
      const line = codeLines[currentLine];
      if (typedCode.length < line.length) {
        const timeout = setTimeout(() => {
          setTypedCode(prev => prev + line[prev.length]);
        }, Math.random() * 50 + 30);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setTypedCode(prev => prev + '\n');
          setCurrentLine(prev => prev + 1);
        }, 300);
        return () => clearTimeout(timeout);
      }
    }
  }, [typedCode, currentLine, codeLines]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white px-4 py-12">
      <div className="max-w-6xl w-full">
        {/* Title with gradient */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            Code Together in Real-Time
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto">
            Collaborate on code with your team instantly. No setup, just pure coding magic.
          </p>
        </motion.div>

        {/* Animated Code Editor */}
        <div className="relative">
          {/* Editor toolbar */}
          <div className="flex items-center bg-gray-800 rounded-t-lg px-4 py-2 border-b border-gray-700">
            <div className="flex space-x-2 mr-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-sm text-gray-400">example.jsx</div>
          </div>
          
          {/* Code block with syntax highlighting */}
          <div className="bg-gray-900 rounded-b-lg overflow-hidden shadow-2xl">
            <Highlight
              language="javascript"
              code={typedCode}
              theme={undefined}
            >
              {({ className, style, tokens, getLineProps, getTokenProps }) => (
                <pre 
                  className={className} 
                  style={{
                    ...style,
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '0.9rem',
                    lineHeight: '1.5',
                    padding: '1.5rem',
                    margin: 0,
                    backgroundColor: '#111827',
                    borderRadius: '0 0 0.5rem 0.5rem'
                  }}
                >
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
            
            {/* Animated cursor */}
            {cursorVisible && currentLine < codeLines.length && (
              <motion.div
                className="absolute inline-block w-2 h-6 bg-blue-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                style={{
                  left: `${(typedCode.split('\n').pop()?.length || 0) * 8 + 24}px`,
                  top: `${typedCode.split('\n').length * 24 + 72}px`
                }}
              />
            )}
          </div>
          
          {/* Floating action buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="flex justify-center mt-8 space-x-4"
          >
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-all transform hover:scale-105">
              Start Coding Now
            </button>
            <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-all transform hover:scale-105">
              Watch Demo
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};