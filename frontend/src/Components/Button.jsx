
const VARIANT_CLASSES = {
  primary:
    'bg-amber-300 text-zinc-900 border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] hover:bg-amber-400',
  secondary:
    'bg-white text-zinc-900 border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] hover:bg-zinc-100',
  ghost:
    'bg-transparent text-zinc-700 border-2 border-transparent hover:bg-zinc-200/70 hover:text-zinc-900 shadow-none',
  danger:
    'bg-rose-200 text-zinc-900 border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] hover:bg-rose-300',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3 text-sm rounded-xl gap-1.5',
  md: 'h-11 px-4 text-base rounded-xl gap-2',
  lg: 'h-12 px-6 text-lg rounded-2xl gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  className = '',
  onClick,
  ...props
}) {
  const isInactive = disabled || loading;

  return (
    <button
      type={type}
      disabled={isInactive}
      onClick={onClick}
      className={[
        'inline-flex items-center justify-center font-semibold select-none transition-all cursor-pointer',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        variant !== 'ghost'
          ? 'active:translate-x-0.75 active:translate-y-0.75 active:shadow-none'
          : 'active:scale-[0.98]',
        isInactive
          ? 'opacity-50 cursor-not-allowed pointer-events-none shadow-none'
          : '',
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {loading ? <span>Drawing...</span> : children}
    </button>
  );
}