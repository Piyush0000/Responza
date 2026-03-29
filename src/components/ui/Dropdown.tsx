'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from '@/components/ui/icons';
import styles from './Dropdown.module.css';

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  options: DropdownOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  id?: string;
}

export default function Dropdown({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  label,
  id,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.wrapper} ref={ref} id={id}>
        <button
          className={`${styles.trigger} ${open ? styles.open : ''}`}
          onClick={() => setOpen(!open)}
          type="button"
        >
          {selected ? (
            <span>{selected.label}</span>
          ) : (
            <span className={styles.placeholder}>{placeholder}</span>
          )}
          <ChevronDown size={16} className={styles.chevron} />
        </button>

        {open && (
          <div className={styles.menu}>
            {options.map((opt) => (
              <div
                key={opt.value}
                className={`${styles.option} ${value === opt.value ? styles.selected : ''}`}
                onClick={() => {
                  onChange?.(opt.value);
                  setOpen(false);
                }}
              >
                {opt.label}
                {value === opt.value && <Check size={14} className={styles.check} />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
