"use client";

import { useState } from "react";
import type { Link } from "@/data/profile";

type Props = {
  link: Link;
  initialCount: number;
};

export default function LinkCard({ link, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  function handleClick() {
    setCount((prev) => prev + 1);
    // sendBeacon은 새 탭으로 이동해도 요청이 끝까지 전송됩니다.
    const payload = new Blob([JSON.stringify({ linkId: link.id })], {
      type: "application/json",
    });
    navigator.sendBeacon("/api/clicks", payload);
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-800"
    >
      <span>{link.title}</span>
      <span className="text-sm text-neutral-500 dark:text-neutral-400">
        {count.toLocaleString()}회
      </span>
    </a>
  );
}
