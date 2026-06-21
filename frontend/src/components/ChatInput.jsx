import { useRef, useState, useCallback, useEffect } from 'react'
import { SendHorizonal, Sparkles } from 'lucide-react'

export default function ChatInput({ onSend, isLoading }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  const autoResize = useCallback(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 180) + 'px'
  }, [])

  useEffect(() => { autoResize() }, [value, autoResize])
  useEffect(() => { textareaRef.current?.focus() }, [])

  const handleSubmit = useCallback(() => {
    const trimmed = value.trim()
    if (!trimmed || isLoading) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }, [value, isLoading, onSend])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }, [handleSubmit])

  return (
    <div className="composer-wrap">
      <div className="composer-shell mx-auto max-w-4xl">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="meta-chip">
            <Sparkles size={13} />
            Ask about projects, skills, and experience
          </div>
          <p className="text-faint hidden text-[11px] sm:block">
            Enter to send · Shift+Enter for new line
          </p>
        </div>
        <div className="composer-box">
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Ali Hamza AI…"
            disabled={isLoading}
            className="text-main placeholder:text-faint min-h-[22px] max-h-[180px] flex-1 resize-none overflow-y-auto border-none bg-transparent text-sm leading-relaxed outline-none"
          />
          <button
            onClick={handleSubmit}
            disabled={!value.trim() || isLoading}
            className="primary-icon-button mb-0.5 shrink-0"
            aria-label="Send message"
          >
            {isLoading ? <span className="spinner" /> : <SendHorizonal size={15} />}
          </button>
        </div>
        <p className="text-faint mt-3 text-center text-[11px] sm:hidden">
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  )
}
