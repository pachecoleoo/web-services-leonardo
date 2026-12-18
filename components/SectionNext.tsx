import ArrowIcon from "./ArrowIcon";

type SectionNextProps = {
  href: string;
  title: string;
  number: string;
  light?: boolean;
};

export default function SectionNext({ href, title, light = true }: SectionNextProps) {
  return (
    <div className="mx-auto mt-4 flex w-full max-w-[1150px] justify-center pb-2 md:mt-6 md:pb-0">
      <a
        href={href}
        aria-label={`Ir a la siguiente sección: ${title}`}
        title={`Ir a ${title}`}
        className={`group flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 hover:translate-y-1 focus-visible:translate-y-1 ${light ? "text-white/65 hover:text-white" : "text-black/50 hover:text-[#080808]"}`}
      >
        <ArrowIcon direction="down" width={20} height={20} strokeWidth={1.5} />
      </a>
    </div>
  );
}
