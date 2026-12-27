interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ variant = 'light', size = 'md' }: LogoProps) {
  const imgSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';
  const primaryText = variant === 'dark' ? 'text-white' : 'text-[#01245A]';
  const badgeClass =
    variant === 'dark'
      ? 'bg-[#F8CE31] text-[#001635]'
      : 'bg-[#F8CE31] text-[#001635]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/pensioen-logica-logo.png"
        alt=""
        className={`${imgSize} shrink-0 rounded-full shadow-sm ring-1 ${
          variant === 'dark' ? 'ring-white/20' : 'ring-[#01245A]/15'
        }`}
      />
      <span className={`${textSize} font-extrabold tracking-tight leading-none inline-flex items-center gap-1.5 ${primaryText}`}>
        <span>Pensioen</span>
        <span
          className={`inline-block rounded-md px-1.5 py-0.5 text-[0.88em] font-black tracking-tight -skew-x-6 shadow-xs ${badgeClass}`}
        >
          LOGICA
        </span>
      </span>
    </span>
  );
}
