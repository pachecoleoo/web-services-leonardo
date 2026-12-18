import type { CSSProperties, ReactNode } from "react";
import ArrowIcon, { type ArrowDirection } from "./ArrowIcon";

type BaseProps = {
  children: ReactNode;
  accent?: string;
  arrow?: ArrowDirection;
  className?: string;
};

type Props = BaseProps & (
  | { href: string; type?: never; disabled?: never }
  | { href?: never; type?: "button" | "submit"; disabled?: boolean }
);

export default function BauhausButton({
  children,
  accent = "#2896a4",
  arrow = "up-right",
  className = "",
  ...props
}: Props) {
  const shared = {
    className: `bauhaus-detach group inline-flex items-center justify-between gap-4 rounded-full ${className}`,
    style: { "--detach-color": accent } as CSSProperties,
  };
  const body = (
    <>
      <span className="relative z-10">{children}</span>
      <span aria-hidden="true" className="relative z-10 shrink-0 text-lg transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
        <ArrowIcon direction={arrow} width={19} height={19} />
      </span>
    </>
  );

  if ("href" in props && props.href) {
    return <a href={props.href} {...shared}>{body}</a>;
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      {...shared}
    >
      {body}
    </button>
  );
}
