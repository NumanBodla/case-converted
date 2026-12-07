import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CaseMode,
  MODE_LABELS,
  TitleStyle,
  convertText,
  getTextStats,
} from '../engine/caseConverters';

export interface QuickLinkPill {
  label: string;
  href: string;
  mode: CaseMode;
}

export interface ConverterWorkspaceProps {
  defaultMode: CaseMode;
  primaryModes?: CaseMode[];
  switcherPills?: QuickLinkPill[];
  placeholder?: string;
  compact?: boolean;
  initialText?: string;
}

const DEFAULT_PRIMARY_MODES: CaseMode[] = [
  'sentence_case',
  'lowercase',
  'uppercase',
  'title_case',
];

const EXTRA_QUICK_MODES: CaseMode[] = [
  'capitalized_case',
  'toggle_case',
  'alternating_case',
  'camel_case',
  'pascal_case',
  'snake_case',
  'screaming_snake_case',
  'kebab_case',
  'dot_case',
  'remove_formatting',
  'remove_spaces',
  'binary_encode',
  'hex_encode',
  'small_text',
  'strikethrough',
  'upside_down',
];

const SHORTCUTS: Partial<Record<CaseMode, string>> = {
  lowercase: 'Alt+L',
  uppercase: 'Alt+U',
  all_caps: 'Alt+U',
  title_case: 'Alt+T',
};

const WORKER_MODES = new Set<CaseMode>([
  'lowercase',
  'uppercase',
  'all_caps',
  'title_case',
  'sentence_case',
  'capitalized_case',
  'toggle_case',
  'camel_case',
  'pascal_case',
  'snake_case',
  'screaming_snake_case',
  'kebab_case',
  'dot_case',
  'remove_formatting',
  'plain_text',
  'remove_spaces',
  'remove_underscores',
]);

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const ConverterWorkspace: React.FC<ConverterWorkspaceProps> = ({
  defaultMode,
  primaryModes = DEFAULT_PRIMARY_MODES,
  switcherPills,
  placeholder = 'Paste or type text here to get your case converted instantly...',
  compact = false,
  initialText = '',
}) => {
  const [text, setText] = useState<string>(initialText);
  const [activeMode, setActiveMode] = useState<CaseMode>(defaultMode);
  const [titleStyle, setTitleStyle] = useState<TitleStyle>('AP');
  const [history, setHistory] = useState<string[]>([initialText]);
  const [historyIdx, setHistoryIdx] = useState<number>(0);
  const [announcement, setAnnouncement] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const workerRef = useRef<Worker | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const jobIdRef = useRef<number>(0);

  const stats = getTextStats(text);

  const pushHistory = useCallback(
    (nextText: string) => {
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIdx + 1);
        if (sliced[sliced.length - 1] === nextText) return sliced;
        const updated = [...sliced, nextText].slice(-30);
        setHistoryIdx(updated.length - 1);
        return updated;
      });
    },
    [historyIdx]
  );

  const finalizeConversion = useCallback(
    (converted: string, mode: CaseMode) => {
      setText(converted);
      setActiveMode(mode);
      pushHistory(converted);
      const nextStats = getTextStats(converted);
      setAnnouncement(
        `Text case converted to ${MODE_LABELS[mode]} — ${nextStats.words} ${
          nextStats.words === 1 ? 'word' : 'words'
        }`
      );
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'case_converted', { mode });
      }
    },
    [pushHistory]
  );

  const applyConversion = useCallback(
    (mode: CaseMode, overrideStyle?: TitleStyle) => {
      const styleToUse = overrideStyle ?? titleStyle;
      if (!text) {
        setActiveMode(mode);
        setAnnouncement(`Selected ${MODE_LABELS[mode]} mode. Paste or type text to convert.`);
        return;
      }

      if (text.length > 50_000 && WORKER_MODES.has(mode) && typeof Worker !== 'undefined') {
        if (!workerRef.current) {
          workerRef.current = new Worker('/workers/caseWorker.js');
        }
        const jobId = ++jobIdRef.current;
        workerRef.current.onmessage = (ev: MessageEvent<{ id: number; output: string }>) => {
          if (ev.data.id === jobId) {
            finalizeConversion(ev.data.output, mode);
          }
        };
        workerRef.current.postMessage({ id: jobId, text, mode, titleStyle: styleToUse });
        return;
      }

      const converted = convertText(text, mode, styleToUse);
      finalizeConversion(converted, mode);
    },
    [text, titleStyle, finalizeConversion]
  );

  const handleCopy = useCallback(async () => {
    if (!text) {
      setAnnouncement('Nothing to copy yet. Paste or type text first.');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setAnnouncement(`Copied ${stats.words} words to clipboard.`);
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'copy_output', { mode: activeMode });
      }
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setAnnouncement('Clipboard access blocked. Select text and press Ctrl+C / Cmd+C.');
    }
  }, [text, stats.words, activeMode]);

  const handleDownloadTxt = useCallback(() => {
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `case-converted-${activeMode}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setAnnouncement(`Downloaded case-converted-${activeMode}.txt`);
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'download_txt', { mode: activeMode });
    }
  }, [text, activeMode]);

  const handleClear = useCallback(() => {
    setText('');
    pushHistory('');
    setAnnouncement('Editor cleared.');
  }, [pushHistory]);

  const handleUndo = useCallback(() => {
    if (historyIdx > 0) {
      const nextIdx = historyIdx - 1;
      setHistoryIdx(nextIdx);
      setText(history[nextIdx]);
      setAnnouncement('Undid last conversion.');
    }
  }, [history, historyIdx]);

  const handleRedo = useCallback(() => {
    if (historyIdx < history.length - 1) {
      const nextIdx = historyIdx + 1;
      setHistoryIdx(nextIdx);
      setText(history[nextIdx]);
      setAnnouncement('Redid conversion.');
    }
  }, [history, historyIdx]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const converted = convertText(content, activeMode, titleStyle);
      finalizeConversion(converted, activeMode);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === 'l') {
        e.preventDefault();
        applyConversion('lowercase');
      } else if (key === 'u') {
        e.preventDefault();
        applyConversion('uppercase');
      } else if (key === 't') {
        e.preventDefault();
        applyConversion('title_case');
      } else if (key === 'c') {
        e.preventDefault();
        void handleCopy();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [applyConversion, handleCopy]);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  return (
    <div className="converter-card">
      <div className="converter-topbar">
        <div className="style-select-group">
          <label htmlFor="title-style-select">Title Case Style:</label>
          <select
            id="title-style-select"
            className="style-select"
            value={titleStyle}
            onChange={(e) => {
              const nextStyle = e.target.value as TitleStyle;
              setTitleStyle(nextStyle);
              if (activeMode === 'title_case' && text) {
                applyConversion('title_case', nextStyle);
              }
            }}
          >
            <option value="AP">AP Stylebook</option>
            <option value="MLA">MLA (9th Ed.)</option>
            <option value="Chicago">Chicago (18th Ed.)</option>
            <option value="APA">APA (7th Ed.)</option>
          </select>
        </div>

        <span className="privacy-badge">
          <span aria-hidden="true">●</span> 100% Client-Side Privacy
        </span>
      </div>

      <label htmlFor="case-converter-input" className="sr-only">
        Paste or type text to convert case
      </label>
      <textarea
        id="case-converter-input"
        className="converter-textarea"
        style={compact ? { minHeight: '115px' } : undefined}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          pushHistory(e.target.value);
        }}
        placeholder={placeholder}
        spellCheck={false}
      />

      <div className="stats-bar">
        <div className="stats-items">
          <span>
            Chars: <strong>{stats.characters}</strong>
          </span>
          <span>
            Words: <strong>{stats.words}</strong>
          </span>
          <span>
            Sentences: <strong>{stats.sentences}</strong>
          </span>
          <span>
            Lines: <strong>{stats.lines}</strong>
          </span>
        </div>
        {text.length > 50_000 && <span>Web Worker Active (&gt;50k chars)</span>}
      </div>

      <div className="mode-grid-primary" role="group" aria-label="Primary case conversion modes">
        {primaryModes.map((mode) => {
          const isActive = activeMode === mode;
          const shortcut = SHORTCUTS[mode];
          return (
            <button
              key={mode}
              type="button"
              className={`mode-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => applyConversion(mode)}
            >
              <span>{MODE_LABELS[mode]}</span>
              {shortcut && <span className="kbd-hint">{shortcut}</span>}
            </button>
          );
        })}
      </div>

      {!compact && (
        <div className="chip-scroll-row" role="region" aria-label="More conversion modes">
          {EXTRA_QUICK_MODES.filter((m) => !primaryModes.includes(m)).map((mode) => (
            <button
              key={mode}
              type="button"
              className={`mode-chip ${activeMode === mode ? 'is-active' : ''}`}
              onClick={() => applyConversion(mode)}
            >
              {MODE_LABELS[mode]}
            </button>
          ))}
        </div>
      )}

      {switcherPills && switcherPills.length > 0 && (
        <nav className="chip-scroll-row" aria-label="Dedicated tool pages">
          {switcherPills.map((pill) => (
            <a key={pill.href} href={pill.href} className="mode-chip">
              {pill.label}
            </a>
          ))}
        </nav>
      )}

      <div className="utility-actions">
        <button type="button" className="btn-primary" onClick={handleCopy}>
          {copied ? 'Copied Output' : 'Copy Output'}
          <span className="kbd-hint">Alt+C</span>
        </button>
        <button type="button" className="btn-secondary" onClick={handleDownloadTxt} disabled={!text}>
          Download .TXT
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => fileInputRef.current?.click()}
        >
          Upload .TXT
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.md,.csv,text/plain"
          className="sr-only"
          onChange={handleFileUpload}
        />
        <button
          type="button"
          className="btn-secondary"
          onClick={handleUndo}
          disabled={historyIdx <= 0}
        >
          Undo
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleRedo}
          disabled={historyIdx >= history.length - 1}
        >
          Redo
        </button>
        <button type="button" className="btn-secondary" onClick={handleClear} disabled={!text}>
          Clear
        </button>
      </div>

      <div aria-live="polite" className={announcement ? 'live-toast' : 'sr-only'}>
        {announcement}
      </div>

      <div className="mobile-sticky-bar" role="region" aria-label="Quick actions">
        <button type="button" className="btn-primary" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button type="button" className="btn-secondary" onClick={handleDownloadTxt} disabled={!text}>
          .TXT
        </button>
        <button type="button" className="btn-secondary" onClick={handleClear} disabled={!text}>
          Clear
        </button>
      </div>
    </div>
  );
};
