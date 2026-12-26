interface EduviaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
  subtitleClassName?: string;
}

const SIZE_MAP = {
  sm: 'h-9 w-9 rounded-xl',
  md: 'h-12 w-12 rounded-2xl',
  lg: 'h-20 w-20 rounded-3xl',
};

const ICON_SIZE_MAP = {
  sm: 'h-5 w-5',
  md: 'h-7 w-7',
  lg: 'h-11 w-11',
};

export function EduviaLogo({
  size = 'sm',
  showWordmark = true,
  subtitle,
  subtitleClassName = '',
}: EduviaLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex shrink-0 items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-blue-600/25 ring-1 ring-white/25 ${SIZE_MAP[size]}`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={ICON_SIZE_MAP[size]}
          aria-hidden="true"
        >
          {/* Graduation cap diamond + open book / upward spark */}
          <path
            d="M20 7L5 14.5L20 22L35 14.5L20 7Z"
            fill="currentColor"
            fillOpacity="0.95"
          />
          <path
            d="M10.5 18.5V25.5C10.5 27.6 14.7 30.5 20 30.5C25.3 30.5 29.5 27.6 29.5 25.5V18.5L20 23.2L10.5 18.5Z"
            fill="currentColor"
            fillOpacity="0.78"
          />
          <path
            d="M32.5 16.5V24.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="32.5" cy="26" r="1.8" fill="#BAE6FD" />
        </svg>
      </span>

      {showWordmark && (
        <div className="text-left">
          <span
            className={`font-display block font-extrabold tracking-tight text-slate-900 dark:text-white leading-none ${
              size === 'lg' ? 'text-4xl sm:text-5xl' : size === 'md' ? 'text-2xl' : 'text-lg'
            }`}
          >
            Eduvia
          </span>
          {subtitle && (
            <span
              className={`${subtitleClassName} mt-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
