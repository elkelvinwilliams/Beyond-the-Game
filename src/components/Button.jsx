export default function Button({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  size = 'lg',
  variant = 'primary',
  surface = 'light',
}) {
  const sizeClasses =
    size === 'sm'
      ? 'px-4 sm:px-5 py-2.5 text-xs sm:text-sm'
      : size === 'md'
        ? 'px-5 sm:px-6 py-3 text-sm'
        : 'px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base';

  let toneClasses;
  if (surface === 'dark') {
    toneClasses =
      variant === 'primary'
        ? 'bg-[#FFFFFF] text-[#0A0A0A] border border-[#FFFFFF] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-[#0A0A0A]'
        : 'bg-transparent text-[#FFFFFF] border border-[#FFFFFF]/40 hover:bg-[#FFFFFF] hover:text-[#0A0A0A] hover:border-[#FFFFFF] focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-[#0A0A0A]';
  } else {
    toneClasses =
      variant === 'primary'
        ? 'bg-[#0A0A0A] text-[#FFFFFF] border border-[#0A0A0A] hover:bg-[#FFFFFF] hover:text-[#0A0A0A] focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-[#FFFFFF]'
        : 'bg-transparent text-[#0A0A0A] border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-[#FFFFFF]';
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex max-w-full items-center justify-center rounded-[4px] font-medium tracking-[0.01em] text-center leading-snug transition-colors duration-200 sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-55 disabled:cursor-not-allowed ${sizeClasses} ${toneClasses} ${className}`}
    >
      <span className="inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}
