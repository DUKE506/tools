import { Time } from "@/components/features/theme/time";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center h-full px-12 relative">
      <Time />

      <Link href={"/qr"}>
        <div className="bg-(--primary) text-(--background) text-3xl w-50 rounded-sm px-4 py-2">
          QR
        </div>
      </Link>
    </div>
  );
}
