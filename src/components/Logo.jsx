export default function Logo({ className = "w-auto h-12" }) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <span className="font-serif text-3xl md:text-4xl font-normal tracking-wide text-white leading-none">
        CMS
      </span>
      <div className="w-full h-[1px] bg-cms-taupe/60 my-1"></div>
      <span className="font-sans text-[0.45rem] tracking-[0.3em] text-white/90 uppercase w-full text-center">
        Holdings
      </span>
    </div>
  );
}
