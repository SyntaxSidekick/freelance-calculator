import React, { useRef, useCallback, useEffect, useState } from 'react';
import { Button } from './ui';
import type { ProjectScope } from '../types';

interface ProjectScopePanelProps {
  projectScope: ProjectScope;
  onUpdateProjectScope: (updates: Partial<ProjectScope>) => void;
}

interface ToolbarCommand {
  name: string;
  command: string;
  value?: string;
  icon: string;
  title: string;
  type?: 'button' | 'separator' | 'dropdown';
}

const toolbarCommands: ToolbarCommand[] = [
  { name: 'bold', command: 'bold', icon: '𝐁', title: 'Bold (Ctrl+B)' },
  { name: 'italic', command: 'italic', icon: '𝐼', title: 'Italic (Ctrl+I)' },
  { name: 'underline', command: 'underline', icon: 'U̲', title: 'Underline (Ctrl+U)' },
  { name: 'strikethrough', command: 'strikeThrough', icon: 'S̶', title: 'Strikethrough' },
  { name: 'separator', command: '', icon: '|', title: '', type: 'separator' },
  { name: 'h1', command: 'formatBlock', value: '<h1>', icon: 'H1', title: 'Heading 1' },
  { name: 'h2', command: 'formatBlock', value: '<h2>', icon: 'H2', title: 'Heading 2' },
  { name: 'h3', command: 'formatBlock', value: '<h3>', icon: 'H3', title: 'Heading 3' },
  { name: 'paragraph', command: 'formatBlock', value: '<p>', icon: 'P', title: 'Paragraph' },
  { name: 'separator', command: '', icon: '|', title: '', type: 'separator' },
  { name: 'bulletList', command: 'insertUnorderedList', icon: '• ', title: 'Bullet List' },
  { name: 'numberedList', command: 'insertOrderedList', icon: '1.', title: 'Numbered List' },
  { name: 'separator', command: '', icon: '|', title: '', type: 'separator' },
  { name: 'alignLeft', command: 'justifyLeft', icon: '⫷', title: 'Align Left' },
  { name: 'alignCenter', command: 'justifyCenter', icon: '☰', title: 'Align Center' },
  { name: 'alignRight', command: 'justifyRight', icon: '⫸', title: 'Align Right' },
  { name: 'separator', command: '', icon: '|', title: '', type: 'separator' },
  { name: 'link', command: 'createLink', icon: '🔗', title: 'Insert Link' },
  { name: 'separator', command: '', icon: '|', title: '', type: 'separator' },
  { name: 'undo', command: 'undo', icon: '↶', title: 'Undo (Ctrl+Z)' },
  { name: 'redo', command: 'redo', icon: '↷', title: 'Redo (Ctrl+Y)' }
];

export const ProjectScopePanel = ({ projectScope, onUpdateProjectScope }: ProjectScopePanelProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const handleContentChange = useCallback(() => {
    if (editorRef.current) {
      const content = editorRef.current.innerHTML;
      const text = editorRef.current.innerText || '';
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      setWordCount(words);
      onUpdateProjectScope({ content });
    }
  }, [onUpdateProjectScope]);

  const executeCommand = useCallback((command: ToolbarCommand) => {
    if (!command.command) return;
    
    if (command.name === 'link') {
      const selection = window.getSelection();
      const selectedText = selection?.toString() || '';
      let url = prompt('Enter URL:', 'https://');
      
      if (url) {
        if (selectedText) {
          document.execCommand('createLink', false, url);
        } else {
          const linkText = prompt('Enter link text:', url);
          if (linkText) {
            document.execCommand('insertHTML', false, `<a href="${url}" target="_blank">${linkText}</a>`);
          }
        }
      }
    } else {
      document.execCommand(command.command, false, command.value);
    }
    
    if (editorRef.current) {
      editorRef.current.focus();
    }
    handleContentChange();
  }, [handleContentChange]);

  const resetContent = () => {
    if (editorRef.current) {
      editorRef.current.innerHTML = '<p><br></p>';
      onUpdateProjectScope({ content: '' });
      setWordCount(0);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const insertTable = () => {
    const rows = parseInt(prompt('Number of rows:', '3') || '3');
    const cols = parseInt(prompt('Number of columns:', '3') || '3');
    
    if (rows > 0 && cols > 0) {
      let tableHTML = '<table border="1" style="border-collapse: collapse; width: 100%;">';
      
      for (let r = 0; r < rows; r++) {
        tableHTML += '<tr>';
        for (let c = 0; c < cols; c++) {
          tableHTML += '<td style="padding: 8px; border: 1px solid #ddd;">&nbsp;</td>';
        }
        tableHTML += '</tr>';
      }
      tableHTML += '</table><p><br></p>';
      
      document.execCommand('insertHTML', false, tableHTML);
      handleContentChange();
    }
  };

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    // Handle keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault();
          document.execCommand('bold');
          handleContentChange();
          break;
        case 'i':
          e.preventDefault();
          document.execCommand('italic');
          handleContentChange();
          break;
        case 'u':
          e.preventDefault();
          document.execCommand('underline');
          handleContentChange();
          break;
        case 'z':
          e.preventDefault();
          if (e.shiftKey) {
            document.execCommand('redo');
          } else {
            document.execCommand('undo');
          }
          handleContentChange();
          break;
        case 'y':
          e.preventDefault();
          document.execCommand('redo');
          handleContentChange();
          break;
      }
    }
    
    // Handle Enter key to maintain proper paragraph structure
    if (e.key === 'Enter' && !e.shiftKey) {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        const currentElement = range.startContainer.parentElement;
        
        // If we're in a heading, convert to paragraph on Enter
        if (currentElement && ['H1', 'H2', 'H3'].includes(currentElement.tagName)) {
          e.preventDefault();
          document.execCommand('formatBlock', false, '<p>');
          return;
        }
      }
    }
  }, [handleContentChange]);

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    const html = e.clipboardData.getData('text/html');
    
    // If pasting HTML, clean it up
    if (html && html.trim()) {
      const cleanHTML = html
        .replace(/<script[^>]*>.*?<\/script>/gi, '')
        .replace(/<style[^>]*>.*?<\/style>/gi, '')
        .replace(/style="[^"]*"/gi, '')
        .replace(/class="[^"]*"/gi, '');
      document.execCommand('insertHTML', false, cleanHTML);
    } else {
      // Plain text paste
      document.execCommand('insertText', false, text);
    }
    
    handleContentChange();
  }, [handleContentChange]);

  // Initialize editor
  useEffect(() => {
    if (editorRef.current) {
      const editor = editorRef.current;
      
      // Set initial content if empty
      if (!projectScope.content || projectScope.content.trim() === '') {
        editor.innerHTML = '<p><br></p>';
      } else if (editor.innerHTML !== projectScope.content) {
        editor.innerHTML = projectScope.content;
      }
      
      // Ensure proper direction and prevent RTL issues
      const ensureDirection = () => {
        editor.style.direction = 'ltr';
        editor.style.textAlign = 'left';
        editor.setAttribute('dir', 'ltr');
        
        // Apply LTR to all child elements
        const allElements = editor.querySelectorAll('*');
        allElements.forEach((element) => {
          (element as HTMLElement).style.direction = 'ltr';
        });
      };
      
      ensureDirection();
      
      const handleInput = () => {
        ensureDirection();
        handleContentChange();
      };
      
      editor.addEventListener('input', handleInput);
      
      return () => {
        editor.removeEventListener('input', handleInput);
      };
    }
  }, [handleContentChange, projectScope.content]);

  return (
    <section className={`panel is-active ${isFullscreen ? 'fullscreen-editor' : ''}`} aria-label="Project Scope">
      <style jsx>{`
        .fullscreen-editor {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 9999;
          background: var(--background);
          padding: 20px;
          overflow-y: auto;
        }
        
        .rich-text-toolbar {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          padding: 12px;
          background: var(--surface-variant);
          border: 1px solid var(--outline-variant);
          border-radius: 8px 8px 0 0;
          align-items: center;
        }
        
        .toolbar-separator {
          width: 1px;
          height: 24px;
          background: var(--outline);
          margin: 0 4px;
        }
        
        .rich-text-editor {
          min-height: 300px;
          max-height: ${isFullscreen ? 'calc(100vh - 200px)' : '500px'};
          overflow-y: auto;
          padding: 16px;
          border: 1px solid var(--outline-variant);
          border-top: none;
          border-radius: 0 0 8px 8px;
          background: var(--surface);
          font-family: var(--font-family);
          font-size: 14px;
          line-height: 1.5;
          color: var(--on-surface);
          direction: ltr !important;
          text-align: left !important;
        }
        
        .rich-text-editor:focus {
          outline: 2px solid var(--primary);
          outline-offset: -2px;
        }
        
        .rich-text-editor h1,
        .rich-text-editor h2,
        .rich-text-editor h3 {
          margin: 16px 0 8px 0;
          font-weight: bold;
          direction: ltr !important;
        }
        
        .rich-text-editor h1 { font-size: 24px; }
        .rich-text-editor h2 { font-size: 20px; }
        .rich-text-editor h3 { font-size: 18px; }
        
        .rich-text-editor p {
          margin: 8px 0;
          direction: ltr !important;
        }
        
        .rich-text-editor ul,
        .rich-text-editor ol {
          margin: 8px 0;
          padding-left: 24px;
          direction: ltr !important;
        }
        
        .rich-text-editor li {
          margin: 4px 0;
          direction: ltr !important;
        }
        
        .rich-text-editor a {
          color: var(--primary);
          text-decoration: underline;
        }
        
        .rich-text-editor table {
          border-collapse: collapse;
          width: 100%;
          margin: 16px 0;
        }
        
        .rich-text-editor td,
        .rich-text-editor th {
          border: 1px solid var(--outline);
          padding: 8px;
          direction: ltr !important;
        }
        
        .editor-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
          background: var(--surface-variant);
          border: 1px solid var(--outline-variant);
          border-top: none;
          border-radius: 0 0 8px 8px;
          font-size: 12px;
          color: var(--on-surface-variant);
        }
        
        .editor-stats {
          display: flex;
          gap: 16px;
        }
        
        .toolbar-button {
          min-width: 32px;
          height: 32px;
          padding: 4px 8px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: var(--on-surface);
          transition: all 0.2s;
        }
        
        .toolbar-button:hover {
          background: var(--primary-container);
          color: var(--on-primary-container);
          border-color: var(--primary);
        }
        
        .toolbar-button:active {
          background: var(--primary);
          color: var(--on-primary);
        }
      `}</style>
      
      <header className="panel__header">
        <h2>Project Scope</h2>
        <p>Define the project scope and deliverables for your client with rich text formatting.</p>
      </header>

      <div className="line-items">
        <div className="item-row">
          <div className="item-row__top">
            <div className="rich-text-toolbar">
              {toolbarCommands.map((cmd, index) => (
                cmd.type === 'separator' ? (
                  <div key={index} className="toolbar-separator" />
                ) : (
                  <button
                    key={cmd.name}
                    className="toolbar-button"
                    onClick={() => executeCommand(cmd)}
                    title={cmd.title}
                    type="button"
                  >
                    {cmd.icon}
                  </button>
                )
              ))}
              
              <div className="toolbar-separator" />
              
              <button
                className="toolbar-button"
                onClick={insertTable}
                title="Insert Table"
                type="button"
              >
                ⊞
              </button>
              
              <button
                className="toolbar-button"
                onClick={toggleFullscreen}
                title="Toggle Fullscreen"
                type="button"
              >
                {isFullscreen ? '⊟' : '⊡'}
              </button>
            </div>
          </div>
        </div>

        <div className="item-row">
          <div className="item-row__top">
            <div
              ref={editorRef}
              className="rich-text-editor"
              contentEditable
              suppressContentEditableWarning
              onInput={handleContentChange}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              data-placeholder="Describe the project scope, deliverables, timeline, and any special requirements..."
              dir="ltr"
            />
          </div>
        </div>
      </div>

      <footer className="editor-footer">
        <div className="editor-stats">
          <span>Words: {wordCount}</span>
          <span>Characters: {(projectScope.content || '').replace(/<[^>]*>/g, '').length}</span>
        </div>
        
        <div className="panel__footer-right">
          <Button 
            variant="text"
            onClick={resetContent}
          >
            Clear Content
          </Button>
          
          {isFullscreen && (
            <Button 
              variant="filled"
              onClick={() => setIsFullscreen(false)}
            >
              Exit Fullscreen
            </Button>
          )}
        </div>
      </footer>
    </section>
  );
};