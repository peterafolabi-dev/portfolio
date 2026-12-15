import { useEffect, useRef, useState } from 'react';
import { answerQuestion, boundedChatHistory, safeChatHref, splitSafeLinks, type BotReply } from '../lib/chatbot';

type Msg = { from: 'bot' | 'me'; text: string; links?: BotReply['links'] };

const SUGGEST = ['What has Peter built?', 'Tell me about Oja Ledger', 'How does he test?', 'Is he available to hire?', 'What did he get wrong?'];

export default function AskPeter() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: 'Hi! I answer questions about Peter using only what is on this site. Ask away, or tap a question.' }]);
  const [val, setVal] = useState('');
  const [ai, setAi] = useState(false);
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  };

  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }); }, [msgs, open]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape' && open) close(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const ask = async (raw: string) => {
    const text = raw.trim();
    if (!text || text.length > 500 || busy) return;
    const history = boundedChatHistory([
      ...msgs.filter((message) => message !== msgs[0]).map((message) => ({ role: message.from === 'me' ? 'user' as const : 'assistant' as const, content: message.text })),
      { role: 'user' as const, content: text },
    ]);
    setMsgs((current) => [...current, { from: 'me', text }]);
    setVal('');
    setBusy(true);
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history }) });
      if (!response.ok) throw new Error('AI unavailable');
      const payload: unknown = await response.json();
      if (!payload || typeof payload !== 'object' || !('reply' in payload) || typeof payload.reply !== 'string' || !payload.reply.trim()) throw new Error('Invalid AI response');
      const reply = payload.reply;
      setAi(true);
      setMsgs((current) => [...current, { from: 'bot', text: reply }]);
    } catch {
      setAi(false);
      setMsgs((current) => [...current, { from: 'bot', ...answerQuestion(text) }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+5.25rem)] right-3 z-50 md:bottom-[calc(env(safe-area-inset-bottom,0px)+1.5rem)] md:right-6">
      {open && (
        <div id="ask-peter-dialog" role="dialog" aria-labelledby="ask-peter-title" aria-modal="false" className="mb-3 flex h-[min(32rem,calc(100dvh-8rem-env(safe-area-inset-bottom,0px)))] w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-white/20 bg-ink/95 shadow-[0_20px_60px_-10px_rgba(0,0,0,.9),0_0_30px_rgba(255,74,28,.12)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/[.14] px-4 py-3">
            <div><p id="ask-peter-title" className="text-sm font-semibold text-white">Ask about Peter</p><p className="font-mono text-[10px] uppercase tracking-widest text-cream/75">{ai ? 'AI (Groq) · may make mistakes' : 'Answers from this site'}</p></div>
            <button type="button" onClick={close} aria-label="Close chat" className="grid size-8 place-items-center rounded-full text-cream/90 hover:bg-white/10">✕</button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite" aria-relevant="additions">
            {msgs.map((message, index) => (
              <div key={index} className={message.from === 'me' ? 'flex justify-end' : 'flex'}>
                <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.from === 'me' ? 'bg-accent text-white' : 'border border-white/[.14] bg-panel text-cream/95'}`}>
                  <p>{message.from === 'bot' ? splitSafeLinks(message.text).map((part, partIndex) => part.href
                    ? <a key={`${part.href}-${partIndex}`} href={part.href} target={part.href.startsWith('https://') ? '_blank' : undefined} rel={part.href.startsWith('https://') ? 'noopener noreferrer' : undefined} className="break-all text-teal underline underline-offset-2">{part.text}</a>
                    : <span key={partIndex}>{part.text}</span>) : message.text}</p>
                  {message.links && <div className="mt-2 flex flex-wrap gap-1.5">{message.links.map((link) => {
                    const href = safeChatHref(link.href);
                    return href ? <a key={href} href={href} target={href.startsWith('https://') ? '_blank' : undefined} rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined} className="rounded-full border border-white/25 px-2.5 py-1 font-mono text-[11px] text-teal hover:bg-white/10">{link.label} →</a> : null;
                  })}</div>}
                </div>
              </div>
            ))}
            {msgs.length < 3 && <div className="flex flex-wrap gap-1.5 pt-1">{SUGGEST.map((suggestion) => <button key={suggestion} type="button" onClick={() => ask(suggestion)} className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-cream/95 hover:border-accent hover:text-white">{suggestion}</button>)}</div>}
            {busy && <p role="status" className="px-1 font-mono text-xs text-cream/75">Checking the portfolio facts…</p>}
            <div ref={end} />
          </div>
          <form onSubmit={(event) => { event.preventDefault(); void ask(val); }} className="flex gap-2 border-t border-white/[.14] p-3">
            <input ref={input} value={val} maxLength={500} onChange={(event) => setVal(event.target.value)} placeholder="Ask about projects, tests, hiring…" aria-label="Your question" className="min-w-0 flex-1 rounded-full border border-white/20 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-cream/60 focus:border-accent focus:outline-none" />
            <button type="submit" disabled={busy || !val.trim()} className="rounded-full bg-accent px-4 text-sm font-medium text-white active:scale-95 disabled:opacity-60">{busy ? '…' : 'Send'}</button>
          </form>
        </div>
      )}
      <button ref={launcher} type="button" onClick={() => open ? close() : setOpen(true)} aria-haspopup="dialog" aria-expanded={open} aria-label={open ? 'Close chat' : 'Ask about Peter'} className="ml-auto grid h-10 place-items-center rounded-full bg-accent px-4 text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_0_0_1px_rgba(255,74,28,.55),0_8px_28px_-6px_rgba(255,74,28,.6)] transition active:scale-95 md:h-12 md:px-5 md:text-sm">
        {open ? 'Close' : 'Ask about Peter'}
      </button>
    </div>
  );
}
