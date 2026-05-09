"use client";

import { useState } from "react";

type WechatCopyButtonProps = {
  wechatId: string;
  variant?: "light" | "dark";
};

export function WechatCopyButton({
  wechatId,
  variant = "light",
}: WechatCopyButtonProps) {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(wechatId);
      setCopied(true);
      setMessage(`微信号 ${wechatId} 已复制`);
    } catch {
      setMessage(`请手动添加微信：${wechatId}`);
    }
  }

  return (
    <span className="wechat-copy">
      <button
        className={`btn btn-secondary ${variant === "dark" ? "btn-dark" : ""}`}
        type="button"
        onClick={handleCopy}
      >
        {copied ? "微信号已复制" : `复制微信 ${wechatId}`}
      </button>
      {message ? (
        <span className="copy-tip" aria-live="polite">
          {message}
        </span>
      ) : null}
    </span>
  );
}
