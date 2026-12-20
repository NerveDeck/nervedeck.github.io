import Image from "next/image";
import icon from "@/app/icon.png";

export function Logo({ size = 22 }: { size?: number }) {
  return <Image src={icon} alt="" width={size} height={size} className="rounded-[22%]" priority />;
}
