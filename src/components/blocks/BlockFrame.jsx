export default function BlockFrame({ children, className = "" }) {
  return (
    <div className={`border border-white/10 bg-black/45 p-4 md:p-5 ${className}`}>
      {children}
    </div>
  );
}
