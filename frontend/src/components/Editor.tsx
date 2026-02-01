import { useState, useRef, useEffect, useCallback } from 'react';

interface EditorProps {
  content: string;
  onChange: (content: string) => void;
  disabled?: boolean;
}

export function Editor({ content, onChange, disabled = false }: EditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);
  const [lineCount, setLineCount] = useState(1);

  const updateLineNumbers = useCallback(() => {
    const lines = content.split('\n').length;
    setLineCount(Math.max(lines, 1));
  }, [content]);

  useEffect(() => {
    updateLineNumbers();
  }, [content, updateLineNumbers]);

  const handleScroll = () => {
    if (textareaRef.current && lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Handle Tab key
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newContent = content.substring(0, start) + '  ' + content.substring(end);
      
      onChange(newContent);
      
      // Set cursor position after the inserted tab
      requestAnimationFrame(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      });
    }
  };

  return (
    <div className="flex flex-1 overflow-hidden bg-editor-bg rounded-lg border border-border">
      {/* Line numbers */}
      <div
        ref={lineNumbersRef}
        className="flex-shrink-0 overflow-hidden select-none py-4 pr-3 pl-4 text-right font-mono text-sm text-editor-lineNumber bg-editor-bg border-r border-border"
        style={{ minWidth: '60px' }}
      >
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i + 1} className="leading-6 h-6">
            {i + 1}
          </div>
        ))}
      </div>

      {/* Editor textarea */}
      <textarea
        ref={textareaRef}
        value={content}
        onChange={handleChange}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        spellCheck={false}
        className="flex-1 resize-none bg-transparent py-4 px-4 font-mono text-sm text-foreground focus:outline-none leading-6 editor-scrollbar disabled:opacity-50 disabled:cursor-not-allowed"
        placeholder="Start typing..."
      />
    </div>
  );
}
