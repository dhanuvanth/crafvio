import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** Pass `null` to render the mark without a link. */
  href?: string | null;
  showWordmark?: boolean;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
};

export function BrandLogo({
  href = "/",
  showWordmark = true,
  className,
  markClassName,
  wordmarkClassName,
}: BrandLogoProps) {
  const content = (
    <>
      <Image
        src="/brand/crafvio-mark.svg"
        alt=""
        width={36}
        height={36}
        unoptimized
        className={cn("size-9 shrink-0 rounded-[0.7rem]", markClassName)}
        priority
      />
      {showWordmark ? (
        <span className={cn("text-[0.95rem] font-semibold tracking-tight", wordmarkClassName)}>
          Crafvio
        </span>
      ) : null}
    </>
  );

  if (href === null) {
    return <span className={cn("inline-flex items-center gap-2.5", className)}>{content}</span>;
  }

  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 opacity-100 transition hover:opacity-90", className)}
      aria-label="Crafvio home"
    >
      {content}
    </Link>
  );
}
