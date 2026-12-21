import Image from "next/image";

interface PixelHabaneroProps {
  width?: number;
  height?: number;
  rotate?: number;
  className?: string;
}

export function PixelHabanero({
  width = 170,
  height = 170,
  rotate = 0,
  className = "",
}: PixelHabaneroProps) {
  return (
    <Image
      src="/images/habanero-app-icon.svg"
      alt="Official Habanero App Logo"
      width={width}
      height={height}
      unoptimized
      className={`object-contain ${className}`}
      style={{
        display: "block",
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
      }}
      priority
    />
  );
}
