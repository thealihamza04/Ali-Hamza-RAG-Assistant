import { useState, useRef, useEffect, useCallback } from 'react'
import axios from 'axios'
import { Bot } from 'lucide-react'
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from '@/components/ai-elements/conversation'
import {
  Message,
  MessageContent,
  MessageResponse,
} from '@/components/ai-elements/message'
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from '@/components/ai-elements/prompt-input'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const SUGGESTIONS = [
  'Who is Ali Hamza?',
  'What projects has he built?',
  'What are his technical skills?',
  'What is he currently working on?',
]

export default function App() {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const chatShellRef = useRef(null)
  const composerRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, isLoading])

  useEffect(() => {
    const shell = chatShellRef.current
    const composer = composerRef.current
    if (!shell || !composer) return

    const updateComposerHeight = () => {
      shell.style.setProperty('--composer-height', `${composer.offsetHeight}px`)
    }

    updateComposerHeight()

    const observer = new ResizeObserver(() => {
      updateComposerHeight()
    })

    observer.observe(composer)
    window.addEventListener('resize', updateComposerHeight)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateComposerHeight)
    }
  }, [])

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return
    setError(null)

    const userMsg = { role: 'user', content: text, id: Date.now() }
    setMessages((prev) => [...prev, userMsg])
    setIsLoading(true)

    try {
      const res = await axios.post(`${API_BASE}/chat`, { message: text }, {
        timeout: 60_000,
        headers: { 'Content-Type': 'application/json' },
      })

      const data = res.data ?? {}
      const content = data.response ?? data.message ?? data.answer ?? data.reply ?? data.text ?? (typeof data === 'string' ? data : '')

      if (!content?.trim()) throw new Error('EMPTY_RESPONSE')

      const assistantMsg = { role: 'assistant', content: content.trim(), id: Date.now() }
      setMessages((prev) => [...prev, assistantMsg])
    } catch (err) {
      setError(resolveError(err))
    } finally {
      setIsLoading(false)
    }
  }, [isLoading])

  return (
    <div className="surface-app flex h-screen w-screen overflow-hidden">
      <main ref={chatShellRef} className="chat-shell">
        <header className="minimal-header mb-8 flex min-h-16 shrink-0 items-center gap-3 px-1 py-2 sm:mb-10">
          <div className="brand-mark flex h-9 w-9 items-center justify-center rounded-2xl">
            <Bot size={17} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-main truncate text-sm font-medium sm:text-[15px]">Ali Hamza AI</p>
            <p className="text-faint truncate text-[11px] sm:text-xs">Personal assistant for Ali Hamza&apos;s work and background</p>
          </div>
          <div className="status-chip">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            Connected
          </div>
        </header>

        <section className="messages-frame">
          <Conversation className="min-h-0 flex-1">
            <ConversationContent className="messages-scroll">
              {messages.length === 0 && !isLoading && (
                <ConversationEmptyState className="min-h-full py-12">
                  <div className="empty-state-card max-w-2xl select-none">
                    <div className="mx-auto max-w-xl">
                      <h2 className="text-main text-3xl font-medium tracking-tight sm:text-4xl">
                        Ask about Ali Hamza
                      </h2>
                      <p className="text-muted mx-auto mt-4 max-w-lg text-sm leading-7 sm:text-base">
                        Projects, skills, experience, and current work in one quiet, focused conversation.
                      </p>
                    </div>
                    <div className="mt-10 flex flex-wrap justify-center gap-2.5">
                      {SUGGESTIONS.map((s) => (
                        <button
                          key={s}
                          onClick={() => sendMessage(s)}
                          className="pill-button"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </ConversationEmptyState>
              )}

              {messages.map((msg) => (
                <Message key={msg.id} from={msg.role}>
                  <MessageContent>
                    <MessageResponse data-from={msg.role} message={msg.content} />
                  </MessageContent>
                </Message>
              ))}

              {isLoading && (
                <Message from="assistant">
                  <MessageContent>
                    <div className="message-assistant flex items-center gap-2 rounded-[20px] rounded-bl-sm border px-4 py-3">
                      <span className="loading-dot" />
                      <span className="loading-dot" />
                      <span className="loading-dot" />
                    </div>
                  </MessageContent>
                </Message>
              )}

              {error && (
                <div className="error-banner fade-up mx-auto my-3 max-w-3xl text-sm">
                  <span>⚠️ {error}</span>
                  <button className="icon-button icon-button-xs ml-auto" onClick={() => setError(null)}>✕</button>
                </div>
              )}

              <div className="messages-bottom-spacer" />
              <div ref={messagesEndRef} className="messages-end-anchor" />
            </ConversationContent>

            <ConversationScrollButton className="border-[var(--border-soft)] bg-[var(--bg-panel-strong)] text-[var(--text-main)] backdrop-blur hover:bg-[var(--bg-panel)]" />
          </Conversation>

          <div className="composer-wrap">
            <div ref={composerRef} className="composer-shell mx-auto max-w-4xl">
              <PromptInput
                onSubmit={async ({ text }) => {
                  await sendMessage(text)
                }}
                className="composer-input w-full rounded-[22px]"
              >
                <PromptInputBody>
                  <PromptInputTextarea
                    className="text-main placeholder:text-faint min-h-[72px] resize-none border-0 bg-transparent px-3 py-2 text-sm leading-7 focus-visible:ring-0"
                    placeholder="Message Ali Hamza AI..."
                  />
                </PromptInputBody>

                <PromptInputFooter className="mt-3 items-center">
                  <PromptInputTools />
                  <PromptInputSubmit
                    className="rounded-full border border-[var(--border-soft)] bg-[var(--text-main)] text-[var(--bg-app)] hover:opacity-90"
                    disabled={isLoading}
                    status={isLoading ? 'submitted' : undefined}
                  />
                </PromptInputFooter>
              </PromptInput>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function resolveError(err) {
  if (err.message === 'EMPTY_RESPONSE') return 'The server returned an empty response. Please try again.'
  if (!navigator.onLine) return 'You appear to be offline. Check your network connection.'
  if (err.code === 'ECONNABORTED' || err.message?.toLowerCase().includes('timeout')) return 'The request timed out. Please try again.'
  if (err.code === 'ERR_NETWORK' || !err.response) return `Cannot reach the API server at ${API_BASE}.`
  const status = err.response?.status
  const detail = err.response?.data?.detail ?? err.response?.data?.message
  if (status >= 500) return detail ? `Server error (${status}): ${detail}` : `Server error (${status}).`
  if (status === 404) return 'Endpoint not found (404).'
  if (status === 422) return 'Invalid request format (422).'
  if (status === 429) return 'Too many requests. Please wait and try again.'
  return detail ?? err.message ?? 'An unexpected error occurred.'
}
