import ReactMarkdown from 'react-markdown'
import { Bot, User } from 'lucide-react'

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`fade-up mx-auto flex w-full max-w-4xl gap-3 px-1 py-3 sm:px-2 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${isUser ? 'bg-violet-600 shadow-[0_12px_28px_rgba(139,92,246,0.24)]' : 'accent-fill shadow-[0_12px_28px_rgba(31,182,170,0.22)]'}`}>
        {isUser ? <User size={15} className="text-white" /> : <Bot size={15} />}
      </div>

      {/* Bubble */}
      <div className={`flex max-w-[88%] flex-col gap-1 ${isUser ? 'items-end' : 'items-start sm:max-w-[82%]'}`}>
        <span className="text-faint px-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
          {isUser ? 'You' : 'Ali Hamza AI'}
        </span>
        {isUser ? (
          <div className="surface-panel-strong text-main whitespace-pre-wrap rounded-[22px] rounded-br-sm border px-4 py-3 text-sm leading-7">
            {message.content}
          </div>
        ) : (
          <div className="surface-panel prose-chat text-main rounded-[22px] rounded-bl-sm border px-4 py-3 text-sm leading-7">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        )}
        <span className="text-faint px-1 text-[10px]">{formatTime(message.id)}</span>
      </div>
    </div>
  )
}
