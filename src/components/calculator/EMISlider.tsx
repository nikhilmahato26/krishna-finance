import React, { useEffect, useState } from 'react';

interface EMISliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  minLabel: string;
  maxLabel: string;
  prefix?: string;
  suffix?: string;
  formatDisplay: (val: number) => string;
  onChange: (nextValue: number) => void;
}

export const EMISlider: React.FC<EMISliderProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  minLabel,
  maxLabel,
  prefix,
  suffix,
  formatDisplay,
  onChange,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    if (!isEditing) {
      setDraft(String(value));
    }
  }, [value, isEditing]);

  const progressPercent = Math.min(
    100,
    Math.max(0, ((value - min) / (max - min)) * 100)
  );

  const handleInputFocus = () => {
    setIsEditing(true);
    setDraft(String(value));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setDraft(raw);
    const numeric = Number(raw);
    if (Number.isFinite(numeric) && numeric >= min && numeric <= max) {
      onChange(numeric);
    }
  };

  const commitDraft = () => {
    setIsEditing(false);
    const numeric = Number(draft);
    if (!Number.isFinite(numeric)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.min(max, Math.max(min, numeric));
    onChange(clamped);
    setDraft(String(clamped));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={`${id}-input`}
          className="text-sm font-bold text-[#002B36]"
        >
          {label}
        </label>

        {/* Editable numeric box beside label matching reference & client requirement */}
        <div className="inline-flex items-center rounded-lg border border-[#D0DDE2] bg-[#F5F8FA] focus-within:border-[#00875F] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#00875F]/20 transition-all px-2.5 py-1.5">
          {prefix && (
            <span className="text-xs sm:text-sm font-bold text-[#002B36] mr-1 select-none">
              {prefix}
            </span>
          )}
          <input
            id={`${id}-input`}
            type={isEditing ? 'number' : 'text'}
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            aria-label={`${label} numeric value`}
            value={isEditing ? draft : formatDisplay(value)}
            onFocus={handleInputFocus}
            onChange={handleInputChange}
            onBlur={commitDraft}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.currentTarget.blur();
              }
            }}
            className="w-24 sm:w-28 bg-transparent text-right text-sm font-bold text-[#002B36] tabular-nums focus:outline-none"
          />
          {suffix && (
            <span className="text-xs font-semibold text-[#475467] ml-1 select-none whitespace-nowrap">
              {suffix}
            </span>
          )}
        </div>
      </div>

      {/* Smooth interactive range slider */}
      <input
        id={`${id}-slider`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={`${label} slider`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="kf-slider"
        style={{
          background: `linear-gradient(to right, #00875F 0%, #00875F ${progressPercent}%, #D8E4E6 ${progressPercent}%, #D8E4E6 100%)`,
        }}
      />

      <div className="flex items-center justify-between text-[11.5px] font-medium text-[#667085] tabular-nums">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
};
