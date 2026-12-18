import type { SVGProps } from "react";

/** Flechas vectoriales: evita glifos emoji distintos entre iOS, Android y escritorio. */
export type ArrowDirection = "up-right" | "right" | "down-right" | "left" | "up" | "down";
type Props = Omit<SVGProps<SVGSVGElement>, "children"> & {
  direction?: ArrowDirection;
};

const paths: Record<ArrowDirection, string> = {
  "up-right": "M7 17 17 7M8 7h9v9",
  right: "M4 12h16m-6-6 6 6-6 6",
  "down-right": "M7 7 17 17M8 17h9V8",
  left: "M20 12H4m6-6-6 6 6 6",
  up: "M12 20V4m-6 6 6-6 6 6",
  down: "M12 4v16m-6-6 6 6 6-6",
};

export default function ArrowIcon({
  direction = "up-right",
  width = 18,
  height = 18,
  strokeWidth = 1.8,
  ...props
}: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={width}
      height={height}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={paths[direction]} />
    </svg>
  );
}
