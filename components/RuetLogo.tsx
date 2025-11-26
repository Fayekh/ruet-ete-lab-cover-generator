import React from "react";
import Image from "next/image";

export default function RuetLogo() {
  return (
    <div className="mb-4 flex justify-center">
      <Image
        src="/Picture1.png"
        alt="RUET Logo"
        width={100}
        height={120}
        className="object-contain"
        priority
      />
    </div>
  );
}
