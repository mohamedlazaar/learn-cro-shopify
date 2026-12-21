import React from 'react';
import { useLocation } from 'react-router-dom';
import { Flame, Shield, Sun, Moon, Search, Menu, Languages, Zap } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { getLevelProgress } from '../../services/gamification';
import { ALL_LESSONS } from '../../data/lessons';
import { ProgressRing } from '../ui/ProgressRing';

interface TopbarProps {
  onOpenCommandPalette: () => void;
  onToggleMobileSidebar: () => void;
  onOpenArabicGlossary?: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  onOpenCommandPalette,
  onToggleMobileSidebar,
  onOpenArabicGlossary,
}) => {
  const { gamification, completedLessons } = useProgress();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, isArabic, t } = useLanguage();
  const location = useLocation();
  const isLessonFocusMode = location.pathname.startsWith('/lesson/');

  const levelInfo = getLevelProgress(gamification.xp);
  const totalLessons = ALL_LESSONS.length;
  const finishedLessonsCount = Object.keys(completedLessons).length;
  const overallCurriculumProgress = Math.round((finishedLessonsCount / totalLessons) * 100);

  return (
    <header className="app-topbar">
      {/* Left: Mobile Menu + Tactile Spotlight Terminal Keycap */}
      <div className="topbar-left">
        <button
          onClick={onToggleMobileSidebar}
          className="mobile-menu-btn"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <button
          onClick={onOpenCommandPalette}
          className="topbar-search-btn"
          title={`${t('app.search')} (⌘K)`}
        >
          <span className="search-icon-badge">
            <Search size={13} />
          </span>
          <span className="search-text">{t('app.search')}</span>
          <kbd className="search-kbd">{t('app.searchKbd')}</kbd>
        </button>
      </div>

      {/* Right: HUD Pills — Language, Radar Ring, Combo Streak, XP Reactor, Theme */}
      <div className="topbar-right">
        {/* Tactile Bilingual Switcher */}
        <div className="bilingual-switch-pill" role="group" aria-label="Language Selector">
          <button
            type="button"
            className={`lang-pill-btn ${language === 'en' ? 'is-active' : ''}`}
            onClick={() => setLanguage('en')}
            aria-pressed={language === 'en'}
          >
            <span className="lang-flag">🇺🇸</span>
            <span className="lang-name">EN</span>
          </button>
          <button
            type="button"
            className={`lang-pill-btn ${language === 'ar' ? 'is-active' : ''}`}
            onClick={() => setLanguage('ar')}
            aria-pressed={language === 'ar'}
          >
            <span className="lang-flag">🇸🇦</span>
            <span className="lang-name">العربية</span>
          </button>
        </div>

        {!isLessonFocusMode && (
          <>
            {/* Mastery Radar Ring */}
            <div
              className="topbar-progress-pill"
              title={`${finishedLessonsCount} / ${totalLessons} ${t('dash.lessons')} ${t('app.curriculumDone')}`}
            >
              <ProgressRing progress={overallCurriculumProgress} size={24} strokeWidth={3} />
              <span className="progress-text">
                {finishedLessonsCount}/{totalLessons}
              </span>
            </div>

            {/* Combo Streak Reactor */}
            <div
              className="topbar-streak-pill"
              title={`${gamification.streak} ${t('app.streak')}`}
            >
              <Flame size={15} className="streak-flame" />
              <span className="streak-number">{gamification.streak}d</span>
              {gamification.freezesLeft > 0 && (
                <span className="streak-freeze" title={t('app.freeze')}>
                  <Shield size={11} />
                </span>
              )}
            </div>

            {/* Level & XP Crystal Pill */}
            <div className="topbar-level-pill">
              <Zap size={13} className="level-sparkle" />
              <span className="level-label">
                LVL {levelInfo.currentLevel}
              </span>
              <span className="level-xp-text">{gamification.xp} {t('app.xp')}</span>
            </div>

            {/* Arabic Terms Glossary Trigger */}
            {onOpenArabicGlossary && !isArabic && (
              <button
                onClick={onOpenArabicGlossary}
                className="topbar-glossary-btn"
                title="قاموس المصطلحات العربية (Arabic Terms)"
              >
                <Languages size={14} />
                <span className="glossary-btn-text">Glossary</span>
              </button>
            )}
          </>
        )}

        {/* Day / Night Risograph Theme Switch */}
        <button
          onClick={toggleTheme}
          className="topbar-theme-btn"
          aria-label={theme === 'dark' ? t('app.themeLight') : t('app.themeDark')}
          title={theme === 'dark' ? t('app.themeLight') : t('app.themeDark')}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>

      <style>{`
        .app-topbar {
          height: var(--topbar-height);
          background: var(--bg-glass);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border-subtle);
          position: sticky;
          top: 0;
          z-index: 900;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          gap: 16px;
        }

        .topbar-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .mobile-menu-btn {
          display: none;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          cursor: pointer;
          padding: 7px;
          border-radius: var(--radius-sm);
        }

        .topbar-search-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 10px;
          padding: 5px 10px 5px 7px;
          color: var(--text-secondary);
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          box-shadow: var(--shadow-sm);
          transition: all 0.15s ease;
        }

        .topbar-search-btn:hover {
          border-color: var(--border-muted);
          color: var(--text-primary);
          background: var(--bg-surface-hover);
        }

        .search-icon-badge {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          background: var(--accent-muted);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .search-kbd {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 5px;
          background: var(--bg-app);
          border: 1px solid var(--border-subtle);
          color: var(--text-muted);
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        /* Bilingual Toggle Pill */
        .bilingual-switch-pill {
          display: flex;
          align-items: center;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 10px;
          padding: 3px;
          gap: 2px;
        }

        .lang-pill-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 4px 9px;
          border-radius: 7px;
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-family: var(--font-sans);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .lang-pill-btn:hover {
          color: var(--text-primary);
        }

        .lang-pill-btn.is-active {
          background: var(--accent-primary);
          color: #ffffff;
        }

        .lang-flag {
          font-size: 12px;
          line-height: 1;
        }

        .topbar-progress-pill {
          display: flex;
          align-items: center;
          gap: 7px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          padding: 4px 10px;
          border-radius: 10px;
        }

        .progress-text {
          font-family: var(--font-mono);
          font-size: 11.5px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .topbar-streak-pill {
          display: flex;
          align-items: center;
          gap: 5px;
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.22);
          padding: 5px 10px;
          border-radius: 10px;
        }

        .streak-flame {
          color: #f97316;
          fill: #f97316;
        }

        .streak-number {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          color: #ea580c;
        }

        .streak-freeze {
          color: #0284c7;
          display: flex;
          align-items: center;
        }

        .topbar-level-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.24);
          padding: 5px 11px;
          border-radius: 10px;
        }

        .level-sparkle {
          color: #10b981;
          fill: #10b981;
        }

        .level-label {
          font-family: var(--font-mono);
          font-size: 11.5px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .level-xp-text {
          font-family: var(--font-mono);
          font-size: 11.5px;
          color: #059669;
          font-weight: 700;
        }

        :root:not([data-theme="light"]) .level-xp-text {
          color: #34d399;
        }

        .topbar-glossary-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 11px;
          border-radius: 10px;
          background: var(--accent-muted);
          border: 1px solid transparent;
          color: var(--accent-primary);
          font-family: var(--font-sans);
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .topbar-glossary-btn:hover {
          border-color: var(--accent-glow);
          background: rgba(99, 102, 241, 0.16);
        }

        .topbar-theme-btn {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 10px;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .topbar-theme-btn:hover {
          color: var(--text-primary);
          border-color: var(--border-muted);
          background: var(--bg-surface-hover);
        }

        @media (max-width: 900px) {
          .app-topbar { padding: 0 16px; }
          .mobile-menu-btn { display: flex; }
          .progress-text { display: none; }
          .level-xp-text { display: none; }
        }

        @media (max-width: 640px) {
          .search-text, .search-kbd { display: none; }
          .topbar-progress-pill { display: none; }
          .lang-name { display: none; }
        }
      `}</style>
    </header>
  );
};
