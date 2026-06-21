import { Bot } from 'lucide-react'

export default function TypingIndicator() {
  return (
    <div className="mx-auto flex w-full max-w-4xl gap-3 px-1 py-3 sm:px-2">
      <div className="accent-fill mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl shadow-[0_12px_28px_rgba(31,182,170,0.22)]">
        <Bot size={15} />
      </div>
      <div className="surface-panel flex items-center gap-1.5 rounded-[22px] rounded-bl-sm border px-4 py-4">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  )
}
