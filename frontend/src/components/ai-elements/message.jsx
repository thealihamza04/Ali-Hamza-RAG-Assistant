"use client";

import ReactMarkdown from "react-markdown";
import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
export function Message({
  from = "assistant",
  className,
  children,
  ...props
}) {
  const isUser = from === "user";

  return (
    <div
      className={cn(
        "fade-up mx-auto flex w-full max-w-4xl gap-3 px-1 py-1.5 sm:px-2",
        isUser && "flex-row-reverse",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl border",
          isUser
            ? "border-[var(--border-soft)] bg-[var(--bg-panel)] text-[var(--text-main)]"
            : "brand-mark"
        )}
      >
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </div>

      <div
        className={cn(
          "flex max-w-[88%] flex-col gap-1",
          isUser ? "items-end" : "items-start sm:max-w-[82%]"
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function MessageContent({ className, children, ...props }) {
  return (
    <div className={cn("contents", className)} {...props}>
      {children}
    </div>
  );
}

export function MessageResponse({
  message,
  className,
  children,
  ...props
}) {
  const inferredFrom = props["data-from"] ?? "assistant";
  const isUser = inferredFrom === "user";

  return (
    <>
      {isUser ? (
        <div
          className={cn(
            "message-user text-main whitespace-pre-wrap rounded-[20px] rounded-br-sm border px-4 py-3 text-sm leading-7",
            className
          )}
          {...props}
        >
          {message ?? children}
        </div>
      ) : (
        <div
          className={cn(
            "message-assistant prose-chat text-main rounded-[20px] rounded-bl-sm px-4 py-3 text-sm leading-7",
            className
          )}
          {...props}
        >
          <ReactMarkdown>{typeof message === "string" ? message : children}</ReactMarkdown>
        </div>
      )}
    </>
  );
}
