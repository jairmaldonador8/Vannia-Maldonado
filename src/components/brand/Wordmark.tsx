import type { ElementType } from "react";

type Props = {
  as?: ElementType;
  className?: string;
};

/**
 * The brand wordmark. SINGLE SWAP POINT: when the client sends a logo file,
 * replace the two <span>s with an <svg role="img" aria-label="Vannia Maldonado"
 * className="block w-full h-auto"> — sizing comes from the parent's --wm-w width,
 * so the docking choreography keeps working. Update --wm-k in globals.css only
 * if you keep text.
 */
export function Wordmark({ as: Tag = "span", className = "" }: Props) {
  return (
    <Tag className={`wm-text ${className}`}>
      <span className="sr-only">Vannia Maldonado</span>
      <span aria-hidden="true">
        <span className="wm-word">Vannia</span>
        <span className="wm-word">Maldonado</span>
      </span>
    </Tag>
  );
}
