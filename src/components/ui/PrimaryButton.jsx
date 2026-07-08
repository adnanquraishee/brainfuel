export default function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={`group relative overflow-hidden border border-[#D4FF00]/35 bg-[#D4FF00] px-5 py-4 text-sm font-black uppercase italic tracking-[0.2em] text-black shadow-[0_0_30px_rgba(212,255,0,.12)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
      {...props}
    >
      <span className="absolute inset-y-0 left-0 w-0 bg-white/25 transition-all duration-700 group-hover:w-full" />
      <span className="relative">{children}</span>
    </button>
  );
}
