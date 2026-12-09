type SectionNextProps = {
  href: string;
  title: string;
  number: string;
  light?: boolean;
};

export default function SectionNext({ href, title, light = false }: SectionNextProps) {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-[1500px] justify-center pb-5 md:mt-12 md:pb-2">
      <a
        href={href}
        aria-label={`Ir a la siguiente sección: ${title}`}
        title={`Ir a ${title}`}
        className={`group flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 hover:translate-y-1 focus-visible:translate-y-1 ${light ? "text-white/65 hover:text-white" : "text-black/50 hover:text-[#080808]"}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M12 4v16m0 0-5-5m5 5 5-5" />
        </svg>
      </a>
    </div>
  );
}
