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

const ALL_MODES_ORDER: CaseMode[] = [
  'sentence_case',
  'lowercase',
  'uppercase',
  'title_case',
  'capitalized_case',
  'toggle_case',
  'alternating_case',
  'spongebob_case',
  'camel_case',
  'pascal_case',
  'snake_case',
  'screaming_snake_case',
  'kebab_case',
  'dot_case',
  'remove_formatting',
  'remove_spaces',
  'remove_underscores',
  'markdown_formatter',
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
  placeholder = 'Paste or type text here to get your case converted instantly...',
  compact = false,
  initialText = '',
}) => {
  const [inputText, setInputText] = useState<string>(initialText);
  const [outputText, setOutputText] = useState<string>(() =>
    initialText ? convertText(initialText, defaultMode, 'AP') : ''
  );
  const [activeMode, setActiveMode] = useState<CaseMode>(defaultMode);
  const [titleStyle, setTitleStyle] = useState<TitleStyle>('AP');
  const [history, setHistory] = useState<string[]>([initialText]);
  const [historyIdx, setHistoryIdx] = useState<number>(0);
  const [announcement, setAnnouncement] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [shared, setShared] = useState<boolean>(false);
  const [showMoreMobile, setShowMoreMobile] = useState<boolean>(false);

  const workerRef = useRef<Worker | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const jobIdRef = useRef<number>(0);

  const inputStats = getTextStats(inputText);
  const outputStats = getTextStats(outputText);

  // Build deduplicated primary vs extra modes list
  const uniquePrimaryModes = Array.from(
    new Set(primaryModes.includes(defaultMode) ? primaryModes : [defaultMode, ...primaryModes])
  ).slice(0, 4);
  const extraModes = ALL_MODES_ORDER.filter((m) => !uniquePrimaryModes.includes(m));

  const pushHistory = useCallback(
    (nextInput: string) => {
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIdx + 1);
        if (sliced[sliced.length - 1] === nextInput) return sliced;
        const updated = [...sliced, nextInput].slice(-30);
        setHistoryIdx(updated.length - 1);
        return updated;
      });
    },
    [historyIdx]
  );

  const runConversion = useCallback(
    (sourceText: string, mode: CaseMode, styleToUse: TitleStyle, announce = true) => {
      setActiveMode(mode);
      if (!sourceText) {
        setOutputText('');
        setAnnouncement(
          announce ? `Selected ${MODE_LABELS[mode]} mode. Paste or type text to convert.` : ''
        );
        return;
      }

      const finish = (converted: string) => {
        setOutputText(converted);
        const nextStats = getTextStats(converted);
        setAnnouncement(
          `Text case converted to ${MODE_LABELS[mode]} — ${nextStats.words} ${
            nextStats.words === 1 ? 'word' : 'words'
          }`
        );
        if (announce && typeof window !== 'undefined' && typeof window.gtag === 'function') {
          window.gtag('event', 'case_converted', { mode });
        }
      };

      if (sourceText.length > 50_000 && WORKER_MODES.has(mode) && typeof Worker !== 'undefined') {
        if (!workerRef.current) {
          workerRef.current = new Worker('/workers/caseWorker.js');
        }
        const jobId = ++jobIdRef.current;
        workerRef.current.onmessage = (ev: MessageEvent<{ id: number; output: string }>) => {
          if (ev.data.id === jobId) {
            finish(ev.data.output);
          }
        };
        workerRef.current.postMessage({
          id: jobId,
          text: sourceText,
          mode,
          titleStyle: styleToUse,
        });
        return;
      }

      finish(convertText(sourceText, mode, styleToUse));
    },
    []
  );

  // Restore shared link state from URL hash (#mode=...&text=...) strictly client-side
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    try {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const sharedText = params.get('text');
      const sharedMode = params.get('mode') as CaseMode | null;
      if (sharedText) {
        const modeToApply = sharedMode && MODE_LABELS[sharedMode] ? sharedMode : defaultMode;
        setInputText(sharedText);
        setHistory([sharedText]);
        setHistoryIdx(0);
        runConversion(sharedText, modeToApply, titleStyle, false);
      }
    } catch {
      // Ignore malformed hash
    }
    // Run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleInputChange = (nextVal: string) => {
    setInputText(nextVal);
    pushHistory(nextVal);
    if (!nextVal) {
      setOutputText('');
      setAnnouncement('');
      return;
    }
    runConversion(nextVal, activeMode, titleStyle, false);
  };

  const handleCopy = useCallback(async () => {
    const textToCopy = outputText || inputText;
    if (!textToCopy) {
      setAnnouncement('Nothing to copy yet. Paste or type text first.');
      return;
    }
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      const count = getTextStats(textToCopy).words;
      setAnnouncement(`Copied ${count} ${count === 1 ? 'word' : 'words'} to clipboard.`);
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'copy_output', { mode: activeMode });
      }
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setAnnouncement('Clipboard access blocked. Select output text and press Ctrl+C / Cmd+C.');
    }
  }, [outputText, inputText, activeMode]);

  const handleShare = useCallback(async () => {
    const textToShare = outputText || inputText;
    if (!textToShare) {
      setAnnouncement('Enter text first to share a result.');
      return;
    }
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const hashPayload =
      inputText.length <= 1200
        ? `#mode=${encodeURIComponent(activeMode)}&text=${encodeURIComponent(inputText)}`
        : '';
    const shareUrl = `${baseUrl}${hashPayload}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Case Converted — ${MODE_LABELS[activeMode]}`,
          text: textToShare,
          url: shareUrl,
        });
        setShared(true);
        setAnnouncement('Shared converted output.');
        setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        // Fall back to copying share link/output
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShared(true);
      setAnnouncement('Share link copied to clipboard!');
      setTimeout(() => setShared(false), 2000);
    } catch {
      setAnnouncement('Unable to copy share link automatically.');
    }
  }, [outputText, inputText, activeMode]);

  const handleDownloadTxt = useCallback(() => {
    const content = outputText || inputText;
    if (!content) return;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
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
  }, [outputText, inputText, activeMode]);

  const handleClear = useCallback(() => {
    setInputText('');
    setOutputText('');
    pushHistory('');
    setAnnouncement('Editor cleared.');
  }, [pushHistory]);

  const handleUndo = useCallback(() => {
    if (historyIdx > 0) {
      const nextIdx = historyIdx - 1;
      const prevInput = history[nextIdx];
      setHistoryIdx(nextIdx);
      setInputText(prevInput);
      runConversion(prevInput, activeMode, titleStyle, false);
      setAnnouncement('Undid last edit.');
    }
  }, [history, historyIdx, activeMode, titleStyle, runConversion]);

  const handleRedo = useCallback(() => {
    if (historyIdx < history.length - 1) {
      const nextIdx = historyIdx + 1;
      const nextInput = history[nextIdx];
      setHistoryIdx(nextIdx);
      setInputText(nextInput);
      runConversion(nextInput, activeMode, titleStyle, false);
      setAnnouncement('Redid edit.');
    }
  }, [history, historyIdx, activeMode, titleStyle, runConversion]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setInputText(content);
      pushHistory(content);
      runConversion(content, activeMode, titleStyle, true);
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
        runConversion(inputText, 'lowercase', titleStyle, true);
      } else if (key === 'u') {
        e.preventDefault();
        runConversion(inputText, 'uppercase', titleStyle, true);
      } else if (key === 't') {
        e.preventDefault();
        runConversion(inputText, 'title_case', titleStyle, true);
      } else if (key === 'c') {
        e.preventDefault();
        void handleCopy();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inputText, titleStyle, runConversion, handleCopy]);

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
              runConversion(inputText, 'title_case', nextStyle, true);
            }}
          >
            <option value="AP">AP Stylebook</option>
            <option value="MLA">MLA (9th Ed.)</option>
            <option value="Chicago">Chicago (18th Ed.)</option>
            <option value="APA">APA (7th Ed.)</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: '38px', padding: '0 0.75rem', fontSize: '0.82rem' }}
            onClick={() => {
              const sample =
                'hELLo wORLD, tHIS is A tEST of CASE conversion.\nThe NASA guide to iPhone users.';
              setInputText(sample);
              pushHistory(sample);
              runConversion(sample, activeMode, titleStyle, true);
            }}
          >
            Try Sample
          </button>
          <span className="privacy-badge">
            <span aria-hidden="true">●</span> 100% Client-Side Privacy
          </span>
        </div>
      </div>

      {/* Separate Input & Output Textareas */}
      <div className="converter-io-grid">
        <div className="io-panel">
          <div className="io-panel-header">
            <label htmlFor="case-converter-input" className="io-label">
              Original Input
            </label>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Never overwritten
            </span>
          </div>
          <textarea
            id="case-converter-input"
            className="converter-textarea"
            style={compact ? { minHeight: '115px' } : undefined}
            value={inputText}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={placeholder}
            spellCheck={false}
          />
          <div className="stats-bar">
            <div className="stats-items">
              <span>
                Chars: <strong>{inputStats.characters}</strong>
              </span>
              <span>
                Words: <strong>{inputStats.words}</strong>
              </span>
              <span>
                Lines: <strong>{inputStats.lines}</strong>
              </span>
            </div>
            {inputText.length > 50_000 && <span>Web Worker Active</span>}
          </div>
        </div>

        <div className="io-panel">
          <div className="io-panel-header">
            <label htmlFor="case-converter-output" className="io-label">
              Converted Output ({MODE_LABELS[activeMode]})
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="btn-secondary"
                style={{ minHeight: '34px', padding: '0 0.65rem', fontSize: '0.78rem' }}
                disabled={!outputText}
                onClick={() => {
                  if (!outputText) return;
                  setInputText(outputText);
                  pushHistory(outputText);
                  runConversion(outputText, activeMode, titleStyle, true);
                }}
              >
                Use as Input
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ minHeight: '34px', padding: '0 0.75rem', fontSize: '0.82rem' }}
                onClick={handleCopy}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
          <textarea
            id="case-converter-output"
            className="converter-textarea output-textarea"
            style={compact ? { minHeight: '115px' } : undefined}
            value={outputText}
            readOnly
            placeholder="Your case converted output appears here..."
            aria-label="Converted output text"
          />
          <div className="stats-bar">
            <div className="stats-items">
              <span>
                Chars: <strong>{outputStats.characters}</strong>
              </span>
              <span>
                Words: <strong>{outputStats.words}</strong>
              </span>
              <span>
                Sentences: <strong>{outputStats.sentences}</strong>
              </span>
              <span>
                Lines: <strong>{outputStats.lines}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Non-Scrolling Modes (Each mode appears ONCE; wraps cleanly at desktop widths) */}
      <div className="mode-grid-primary" role="group" aria-label="Primary case conversion modes">
        {uniquePrimaryModes.map((mode) => {
          const isActive = activeMode === mode;
          const shortcut = SHORTCUTS[mode];
          return (
            <button
              key={mode}
              type="button"
              className={`mode-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => runConversion(inputText, mode, titleStyle, true)}
            >
              <span>{MODE_LABELS[mode]}</span>
              {shortcut && <span className="kbd-hint">{shortcut}</span>}
            </button>
          );
        })}
      </div>

      {!compact && (
        <>
          <button
            type="button"
            className="more-modes-toggle"
            aria-expanded={showMoreMobile}
            onClick={() => setShowMoreMobile((v) => !v)}
          >
            {showMoreMobile
              ? 'Hide Extra Modes'
              : `Show All ${extraModes.length} Dev, Clean & Unicode Modes`}
          </button>

          <div
            className={`mode-grid-all-extra ${showMoreMobile ? 'is-expanded' : ''}`}
            role="group"
            aria-label="All developer, cleaning, and Unicode conversion modes"
          >
            {extraModes.map((mode) => (
              <button
                key={mode}
                type="button"
                className={`mode-btn ${activeMode === mode ? 'is-active' : ''}`}
                onClick={() => runConversion(inputText, mode, titleStyle, true)}
              >
                {MODE_LABELS[mode]}
              </button>
            ))}
          </div>
        </>
      )}

      <div className="utility-actions">
        <button type="button" className="btn-primary" onClick={handleCopy}>
          {copied ? 'Copied Output' : 'Copy Output'}
          <span className="kbd-hint">Alt+C</span>
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleShare}
          disabled={!outputText && !inputText}
        >
          {shared ? 'Link Copied!' : 'Share'}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleDownloadTxt}
          disabled={!outputText && !inputText}
        >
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
        <button
          type="button"
          className="btn-secondary"
          onClick={handleClear}
          disabled={!inputText && !outputText}
        >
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
        <button
          type="button"
          className="btn-secondary"
          onClick={handleShare}
          disabled={!outputText && !inputText}
        >
          {shared ? 'Copied!' : 'Share'}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleDownloadTxt}
          disabled={!outputText && !inputText}
        >
          .TXT
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleClear}
          disabled={!inputText && !outputText}
        >
          Clear
        </button>
      </div>
    </div>
  );
};
