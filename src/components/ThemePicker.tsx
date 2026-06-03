import { ThemeId } from '@/types';
import { THEMES } from '@/themes';
import { Palette } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import styles from './ThemePicker.module.css';
import clsx from 'clsx';

type ThemePickerProps = {
  themeId: ThemeId;
  onSelect: (id: ThemeId) => void;
};

export default function ThemePicker({ themeId, onSelect }: ThemePickerProps) {
  const [open, setOpen] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent): void {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={styles.wrapper} ref={ref}>
      <button
        className={styles.trigger}
        onClick={() => setOpen((v) => !v)}
        aria-label="Change theme"
        title="Change theme"
      >
        <Palette size={18} />
        <span className={styles.triggerLabel}>Theme</span>
      </button>

      {open && (
        <div className={styles.dropdown}>
          <p className={styles.dropdownTitle}>Choose a theme</p>
          <div className={styles.grid}>
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                className={clsx(styles.themeBtn, themeId === theme.id && styles.themeBtnActive)}
                onClick={() => {
                  onSelect(theme.id);
                  setOpen(false);
                }}
                title={theme.label}
                aria-label={theme.label}
              >
                <span className={styles.themeSwatch} style={{ background: theme.vars['--color-primary'] }} />
                <span className={styles.themeLabel}>{theme.emoji} {theme.label}</span>
                {themeId === theme.id && (
                  <span className={styles.activeCheck}>✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
