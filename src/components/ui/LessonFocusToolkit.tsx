import React, { useState, useEffect, useRef } from 'react';
import {
  Layers,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Eye,
  StickyNote,
  Maximize2,
  Minimize2,
  Coffee,
  X,
} from 'lucide-react';
import { focusAudioEngine, FocusSoundMode } from '../../services/focusAudioService';
import './LessonFocusToolkit.css';

interface LessonFocusToolkitProps {
  lessonId: string;
  isArabic: boolean;
  focusStepMode: boolean;
  onToggleFocusStepMode: (val: boolean) => void;
  readingSpotlight: boolean;
  onToggleReadingSpotlight: (val: boolean) => void;
  zenMode: boolean;
  onToggleZenMode: (val: boolean) => void;
}

const TIMER_PRESETS = [5, 10, 15, 25];

export const LessonFocusToolkit: React.FC<LessonFocusToolkitProps> = ({
  lessonId,
  isArabic,
  focusStepMode,
  onToggleFocusStepMode,
  readingSpotlight,
  onToggleReadingSpotlight,
  zenMode,
  onToggleZenMode,
}) => {
  // Focus Sprint Timer state
  const [durationMinutes, setDurationMinutes] = useState<number>(10);
  const [secondsLeft, setSecondsLeft] = useState<number>(10 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerFinished, setTimerFinished] = useState<boolean>(false);

  // Ambient Focus Sound state
  const [soundMode, setSoundMode] = useState<FocusSoundMode>('off');

  // Quick Brain-Dump Scratchpad state (saved per lesson)
  const [showScratchpad, setShowScratchpad] = useState<boolean>(false);
  const [scratchText, setScratchText] = useState<string>(() => {
    return localStorage.getItem(`cro_focus_note_${lessonId}`) || '';
  });

  const timerRef = useRef<number | null>(null);

  const handleScratchChange = (val: string) => {
    setScratchText(val);
    localStorage.setItem(`cro_focus_note_${lessonId}`, val);
  };

  // Timer tick effect
  useEffect(() => {
    if (!timerRunning) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerFinished(true);
          focusAudioEngine.playCompletionChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timerRunning]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      focusAudioEngine.stop();
    };
  }, []);

  const handleSelectPreset = (mins: number) => {
    setTimerRunning(false);
    setTimerFinished(false);
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setTimerFinished(false);
    setSecondsLeft(durationMinutes * 60);
  };

  const handleCycleSound = () => {
    const next: FocusSoundMode =
      soundMode === 'off'
        ? 'brown-noise'
        : soundMode === 'brown-noise'
        ? 'soft-rain'
        : 'off';
    setSoundMode(next);
    if (next === 'off') {
      focusAudioEngine.stop();
    } else {
      focusAudioEngine.start(next, 0.25);
    }
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="lft-wrapper">
      <div className="lft-bar" role="toolbar" aria-label="Focus and concentration tools">
        {/* 1. Step-by-Step Focus Mode */}
        <button
          type="button"
          className={`lft-pill-btn ${focusStepMode ? 'is-active-focus' : ''}`}
          onClick={() => onToggleFocusStepMode(!focusStepMode)}
          title="Read one small step at a time instead of the whole page"
        >
          <Layers size={14} />
          <span>
            {isArabic
              ? focusStepMode
                ? 'خطوة بخطوة: مفعل'
                : 'عرض الدرس كاملاً'
              : focusStepMode
              ? 'Step-by-Step: ON'
              : 'Full Page'}
          </span>
        </button>

        {/* 3. Paragraph Spotlight */}
        <button
          type="button"
          className={`lft-pill-btn ${readingSpotlight ? 'is-active-focus' : ''}`}
          onClick={() => onToggleReadingSpotlight(!readingSpotlight)}
          title="Click any paragraph to highlight it and dim the rest"
        >
          <Eye size={14} />
          <span>
            {isArabic
              ? 'تركيز الفقرة'
              : readingSpotlight
              ? 'Spotlight: ON'
              : 'Spotlight'}
          </span>
        </button>

        <div className="lft-divider" />

        {/* 4. Focus Sprint Timer */}
        <div className="lft-timer-group">
          <div className="lft-timer-presets">
            {TIMER_PRESETS.map((m) => (
              <button
                key={m}
                type="button"
                className={`lft-preset-btn ${durationMinutes === m ? 'is-selected' : ''}`}
                onClick={() => handleSelectPreset(m)}
                title={`Set focus timer to ${m} minutes`}
              >
                {m}m
              </button>
            ))}
          </div>
          <span className={`lft-timer-clock ${timerRunning ? 'is-running' : ''}`}>
            {formattedTime}
          </span>
          <button
            type="button"
            className="lft-icon-btn"
            onClick={() => {
              setTimerFinished(false);
              setTimerRunning((r) => !r);
            }}
            title={timerRunning ? 'Pause timer' : 'Start focus timer'}
            aria-label={timerRunning ? 'Pause timer' : 'Start focus timer'}
          >
            {timerRunning ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button
            type="button"
            className="lft-icon-btn"
            onClick={handleResetTimer}
            title="Reset timer"
            aria-label="Reset timer"
          >
            <RotateCcw size={13} />
          </button>
        </div>

        <div className="lft-divider" />

        {/* 5. Focus Sound (Brown Noise / Soft Rain) */}
        <button
          type="button"
          className={`lft-pill-btn ${soundMode !== 'off' ? 'is-active-sound' : ''}`}
          onClick={handleCycleSound}
          title="Play gentle background sound to block distractions"
        >
          {soundMode === 'off' ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <span>
            {soundMode === 'off'
              ? isArabic
                ? 'صوت التركيز'
                : 'Focus Sound'
              : soundMode === 'brown-noise'
              ? isArabic
                ? 'ضوضاء بنية'
                : 'Brown Noise'
              : isArabic
              ? 'مطر هادئ'
              : 'Soft Rain'}
          </span>
        </button>

        {/* 6. Brain Dump / Quick Scratchpad */}
        <button
          type="button"
          className={`lft-pill-btn ${showScratchpad ? 'is-active-focus' : ''}`}
          onClick={() => setShowScratchpad((s) => !s)}
          title="Write down distracting thoughts or quick notes without leaving the lesson"
        >
          <StickyNote size={14} />
          <span>{isArabic ? 'مفكرة سريعة' : 'Quick Note'}</span>
        </button>

        {/* 7. Zen Screen Toggle */}
        <button
          type="button"
          className={`lft-pill-btn ${zenMode ? 'is-active-focus' : ''}`}
          onClick={() => onToggleZenMode(!zenMode)}
          title="Hide sidebar and top bar so only the lesson is on screen"
        >
          {zenMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          <span>{zenMode ? (isArabic ? 'إنهاء العزل' : 'Exit Zen') : isArabic ? 'وضع العزل' : 'Zen Screen'}</span>
        </button>
      </div>

      {/* Gentle Timer Completion Banner */}
      {timerFinished && (
        <div className="lft-done-banner" role="status">
          <div className="lft-done-text">
            <Coffee size={16} />
            <span>
              {isArabic
                ? 'أحسنت! انتهت جلسة التركيز. خذ استراحة قصيرة لمدة دقيقتين أو أكمل.'
                : 'Great focus session! Take a 2-minute stretch and drink water, or start another sprint.'}
            </span>
          </div>
          <button
            type="button"
            className="lft-close-mini"
            onClick={() => setTimerFinished(false)}
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Quick Brain-Dump Scratchpad Drawer */}
      {showScratchpad && (
        <div className="lft-scratchpad">
          <div className="lft-scratchpad-header">
            <span>
              {isArabic
                ? 'مفكرة التركيز (اكتب أي فكرة تشتتك هنا وارجع للدرس فوراً):'
                : 'Focus Brain-Dump — Write any distracting thought or question here so you can stay on the lesson:'}
            </span>
            <button
              type="button"
              className="lft-close-mini"
              onClick={() => setShowScratchpad(false)}
              aria-label="Close scratchpad"
            >
              <X size={14} />
            </button>
          </div>
          <textarea
            className="lft-scratchpad-input"
            rows={2}
            value={scratchText}
            onChange={(e) => handleScratchChange(e.target.value)}
            placeholder={
              isArabic
                ? 'مثال: تذكر مراجعة هذه الفكرة لاحقاً...'
                : 'e.g., Check this idea later / Question to test on my store...'
            }
          />
        </div>
      )}
    </div>
  );
};
