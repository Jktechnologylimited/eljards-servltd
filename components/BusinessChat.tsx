'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, MessageCircle, RotateCcw, Sparkles, X } from 'lucide-react';
import { getBusinessAnswer, type AssistantAnswer } from '@/lib/business-assistant';

type Message = { role: 'user' | 'assistant'; text: string; links?: AssistantAnswer['links'] };
const welcome: Message = { role: 'assistant', text: 'Hi there! Welcome to Eljards. Looking to power your home, find solar equipment, or grow your business? Let’s find your next step.' };
const prompts = ['Solar for my home', 'Explore products', 'Business consulting', 'How much does solar cost?'];
export default function BusinessChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const topic = useRef('');
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  useEffect(() => { if (open) { inputRef.current?.focus(); bottom.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, [open, messages, thinking]);
  const close = () => { setOpen(false); launcher.current?.focus(); };
  function send(value: string) {
    const text = value.trim().slice(0, 500);
    if (!text || thinking) return;
    setMessages(m => [...m, {role:'user', text}]); setInput(''); setThinking(true);
    const response = getBusinessAnswer(text, topic.current);
    timeout.current = setTimeout(() => { topic.current = response.topic; setMessages(m => [...m, {role:'assistant', ...response}]); setThinking(false); }, 650);
  }
  return <div className="fixed bottom-5 right-4 z-[60] sm:bottom-6 sm:right-6">
    {open && <section id="eljards-chat" role="dialog" aria-modal="false" aria-labelledby="chat-title" onKeyDown={e => { if(e.key === 'Escape') close(); }} className="mb-4 flex h-[min(620px,calc(100dvh-120px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl">
      <header className="flex items-center gap-3 bg-brand-primary px-5 py-5 text-white">
        <span className="rounded-2xl bg-white/15 p-3"><Sparkles size={23}/></span>
        <div className="flex-1"><h2 id="chat-title" className="font-bold">Eljards Assistant</h2><p className="mt-1 text-xs text-white/85">Your guide to a brighter future</p></div>
        <button aria-label="Start a new conversation" title="Start a new conversation" className="rounded-lg p-2 hover:bg-white/15 focus-visible:outline-2" onClick={() => { if(timeout.current) clearTimeout(timeout.current); setMessages([welcome]); topic.current=''; setThinking(false); setInput(''); inputRef.current?.focus(); }}><RotateCcw size={17}/></button>
        <button aria-label="Close chat" onClick={close} className="rounded-lg p-2 hover:bg-white/15 focus-visible:outline-2"><X size={20}/></button>
      </header>
      <div className="border-b bg-brand-primary-light/40 px-5 py-2.5 text-[11px] leading-relaxed text-brand-primary-dark">Automated business guide · Answers from our website, no live AI or account access.</div>
      <div className="flex-1 overflow-y-auto bg-slate-50 p-4" role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversation">
        {messages.map((m,i) => <div key={i} className={`mb-4 flex ${m.role==='user'?'justify-end':'justify-start'}`}><div className={`max-w-[92%] rounded-2xl p-3.5 text-sm leading-relaxed ${m.role==='user'?'rounded-br-sm bg-brand-primary text-white':'rounded-bl-sm border border-gray-100 bg-white text-slate-700 shadow-sm'}`}><p className="whitespace-pre-line break-words">{m.text}</p>{m.links?.map(link => <Link key={link.href} href={link.href} className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-brand-primary-light/60 px-3 py-2 text-xs font-semibold text-brand-primary-dark hover:bg-brand-primary-light">{link.label}<ArrowUpRight size={15} className="shrink-0"/></Link>)}</div></div>)}
        {thinking && <p role="status" className="mb-3 text-xs text-slate-500">Finding the right information…</p>}
        <div ref={bottom}/>
      </div>
      <div className="flex flex-wrap gap-2 border-t px-4 pt-3">{prompts.map(p => <button key={p} disabled={thinking} onClick={() => send(p)} className="rounded-full border border-brand-primary/20 px-3 py-1.5 text-[11px] font-medium text-brand-primary hover:bg-brand-primary-light disabled:opacity-50">{p}</button>)}</div>
      <form onSubmit={e => {e.preventDefault(); send(input);}} className="flex gap-2 p-4"><label htmlFor="business-chat-input" className="sr-only">Ask about Eljards</label><input ref={inputRef} id="business-chat-input" maxLength={500} value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about Eljards…" className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-slate-50 px-3 py-3 text-base focus:outline-2 focus:outline-brand-primary"/><button type="submit" disabled={thinking || !input.trim()} aria-label="Send message" className="rounded-xl bg-brand-primary px-3 text-white hover:bg-brand-primary-dark disabled:opacity-40"><ArrowUp size={20}/></button></form>
    </section>}
    <div className="flex justify-end"><button ref={launcher} onClick={() => open ? close() : setOpen(true)} aria-expanded={open} aria-controls="eljards-chat" aria-label={open?'Close Eljards assistant':'Chat with Eljards assistant'} className="flex items-center gap-3 rounded-full bg-brand-primary px-5 py-4 text-sm font-semibold text-white shadow-xl shadow-brand-primary/20 transition hover:-translate-y-1 hover:bg-brand-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary">{open?<X size={22}/>:<MessageCircle size={22}/>}<span>{open?'Close chat':'Ask Eljards'}</span>{!open && <Sparkles size={15}/>}</button></div>
  </div>;
}
