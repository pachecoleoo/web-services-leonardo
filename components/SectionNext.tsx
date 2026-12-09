type SectionNextProps = {
  href: string;
  title: string;
  number: string;
  light?: boolean;
};

export default function SectionNext({ href, title, number, light = false }: SectionNextProps) {
  return (
    <a
      href={href}
      aria-label={`Ir a la siguiente sección: ${title}`}
      className={`group mx-auto mt-14 flex w-full max-w-[1500px] items-center justify-between gap-4 border-t px-1 pb-8 pt-6 transition-colors duration-300 md:mt-20 md:pb-0 ${light ? "border-white/20 text-white" : "border-black/15 text-[#080808]"}`}
    >
      <span className="flex flex-col gap-2">
        <span className={`text-[10px] font-black uppercase tracking-[.2em] ${light ? "text-white/50" : "text-black/45"}`}>
          Siguiente sección / {number}
        </span>
        <span className="text-base font-bold tracking-tight sm:text-lg">{title}</span>
      </span>
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:translate-y-1 group-hover:border-[#2896a4] group-hover:bg-[#2896a4] group-hover:text-white sm:h-14 sm:w-14 ${light ? "border-white/35" : "border-black/25"}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 transition-transform duration-300 group-hover:translate-y-0.5">
          <path d="M12 4v16m0 0-6-6m6 6 6-6" />
        </svg>
      </span>
    </a>
  );
}
