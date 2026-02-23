/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight,
  RotateCcw, 
  Info, 
  ArrowLeft,
  Share2,
  Plus
} from 'lucide-react';
import { Question, AppView } from './types';
import { mockQuestions } from './data/mockQuestions';

// ─── MessageView ─────────────────────────────────────────────────────────────
function MessageView({ setView }: { setView: (v: AppView) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '发送失败');
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '发送失败，请稍后再试');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      <header className="pt-12 px-8 md:px-24 flex justify-between items-baseline">
        <button
          onClick={() => setView('home')}
          className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-40 hover:opacity-100 transition-opacity flex items-center gap-2"
        >
          <ArrowLeft className="w-3 h-3" /> Back to Dive Station
        </button>
        <div className="text-right">
          <span className="block font-display font-extrabold text-2xl tracking-tighter text-text-primary">NOT JUST LOVE</span>
        </div>
      </header>

      <main className="flex-1 px-8 md:px-24 py-24 md:py-32 flex flex-col justify-center">
        <div className="max-w-2xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs text-accent-color uppercase tracking-widest"
          >
            03 / Contact
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-black text-4xl md:text-6xl tracking-tight text-[#403028] leading-tight"
          >
            投递漂流瓶
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-2xl md:text-3xl text-[#F1E9DE] uppercase tracking-wide -mt-2"
          >
            DROP A BOTTLE
          </motion.div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 pt-4"
              >
                <div className="border border-border-color rounded-lg p-10 space-y-4 text-center">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-color">Message Received</p>
                  <p className="text-xl text-text-primary font-display">留言已送达深海。</p>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    感谢你的真诚。我们会在合适的深度与你相遇。
                  </p>
                </div>
                <button
                  onClick={() => setView('home')}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors flex items-center gap-2"
                >
                  <ArrowLeft className="w-3 h-3" /> 返回
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSubmit}
                className="space-y-6 pt-4"
              >
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
                    姓名 / Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="你的名字"
                    className="w-full bg-transparent border border-border-color rounded-lg px-4 py-3 text-text-primary text-sm placeholder:text-text-secondary/40 focus:outline-none focus:border-text-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
                    邮箱 / Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-transparent border border-border-color rounded-lg px-4 py-3 text-text-primary text-sm placeholder:text-text-secondary/40 focus:outline-none focus:border-text-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
                    留言内容 / Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="写下你想说的话……"
                    className="w-full bg-transparent border border-border-color rounded-lg px-4 py-3 text-text-primary text-sm placeholder:text-text-secondary/40 focus:outline-none focus:border-text-primary transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-red-400">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-text-primary hover:bg-accent-color text-white font-mono text-[10px] uppercase tracking-[0.2em] rounded-lg transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : '投递漂流瓶 / DROP A BOTTLE'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="border-t border-border-color py-12 px-8 md:px-24 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
        <div>© 2026 RELATIONSHIP DIVE STATION</div>
        <div className="mt-4 md:mt-0 flex gap-8">
          <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">ORIGNI</a>
          <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">DEEP RESONANCE CONFIRMATION</a>
          <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">CONTACT</a>
        </div>
      </footer>
    </div>
  );
}

// ─── FinaleView ───────────────────────────────────────────────────────────────
function FinaleView({ setView }: { setView: (v: import('./types').AppView) => void }) {
  const [countdown, setCountdown] = React.useState(120);
  const [isRunning, setIsRunning] = React.useState(false);
  const [finished, setFinished] = React.useState(false);

  React.useEffect(() => {
    if (!isRunning) return;
    if (countdown <= 0) {
      setIsRunning(false);
      setFinished(true);
      return;
    }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [isRunning, countdown]);

  const minutes = String(Math.floor(countdown / 60)).padStart(2, '0');
  const seconds = String(countdown % 60).padStart(2, '0');

  const resetTimer = () => {
    setCountdown(120);
    setIsRunning(false);
    setFinished(false);
  };

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      {/* Header */}
      <header className="pt-12 px-8 md:px-24 flex justify-between items-baseline">
        <button
          onClick={() => setView('home')}
          className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-40 hover:opacity-100 transition-opacity flex items-center gap-2"
        >
          <ArrowLeft className="w-3 h-3" /> Back to Dive Station
        </button>
        <div className="text-right">
          <span className="block font-display font-extrabold text-2xl tracking-tighter text-text-primary">NOT JUST LOVE</span>
        </div>
      </header>

      <main className="flex-1 px-8 md:px-24 py-16 md:py-24">
        {/* Title */}
        <div className="max-w-3xl space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs text-accent-color uppercase tracking-widest"
          >
            深潜确认 / Deep Resonance Confirmation
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-black text-4xl md:text-6xl tracking-tight text-[#403028] leading-tight"
          >
            深海共振确认
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black text-2xl md:text-3xl text-[#F1E9DE] uppercase tracking-wide -mt-2"
          >
            DEEP RESONANCE CONFIRMATION
          </motion.div>
        </div>

        {/* Content */}
        <div className="max-w-2xl space-y-0">
          {/* Opening */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border-color py-12 space-y-4"
          >
            <p className="text-lg leading-relaxed text-text-primary">
              恭喜，你们已完成所有下潜任务。
            </p>
            <p className="text-base leading-relaxed text-text-secondary">
              你们的氧气瓶已被丢弃，配重带已被卸下，护目镜也已不再需要。现在，你们正处于最深的黑暗中，唯一的指引，来自彼此。
            </p>
            <p className="font-display font-bold text-text-primary text-lg">
              这是【最终身份验证】。
            </p>
          </motion.div>

          {/* Timer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border-color py-12 space-y-8"
          >
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">无声共鸣计时器</span>
            </div>

            {/* Timer Display */}
            <div className="flex flex-col items-center gap-6">
              <div className={`font-mono font-black text-8xl md:text-9xl tracking-tighter tabular-nums transition-colors duration-500 ${finished ? 'text-accent-color' : 'text-text-primary'}`}>
                {minutes}:{seconds}
              </div>
              {finished && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display font-bold text-accent-color text-xl text-center"
                >
                  共振完成 / RESONANCE COMPLETE
                </motion.p>
              )}
              <div className="flex items-center gap-4">
                {!finished ? (
                  <button
                    onClick={() => setIsRunning(r => !r)}
                    className="px-10 py-4 bg-text-primary text-white font-mono text-xs uppercase tracking-widest rounded-lg hover:bg-accent-color transition-all duration-300"
                  >
                    {isRunning ? '暂停 / PAUSE' : (countdown === 120 ? '开始 / BEGIN' : '继续 / RESUME')}
                  </button>
                ) : null}
                <button
                  onClick={resetTimer}
                  className="px-6 py-4 border border-border-color font-mono text-xs uppercase tracking-widest rounded-lg hover:border-text-primary hover:text-text-primary transition-all duration-300 text-text-secondary"
                >
                  重置 / RESET
                </button>
              </div>
            </div>
          </motion.div>

          {/* Dual / Group Mode */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border-color py-12 space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">双人模式</span>
              </div>
              <p className="text-base leading-relaxed text-text-secondary">
                请摘下最后的面具，凝视对方的眼睛，共享 <span className="text-text-primary font-bold">2分钟的无声呼吸</span>。让所有被言语激起的暗流，在这一刻，汇聚成不可逆的深海潮汐。
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">多人模式</span>
              </div>
              <p className="text-base leading-relaxed text-text-secondary">
                请打破你最后的物理边界，用一个紧密的拥抱，确认彼此的存在。让身体的接触，校准你们在深海中新生成的<span className="text-text-primary font-bold">彼此坐标</span>。
              </p>
            </div>
          </motion.div>

          {/* Closing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border-color pt-16 space-y-6"
          >
            <p className="text-lg leading-relaxed text-text-primary">
              你们已不再是独立的个体，而是共享同一片深渊的存在。
            </p>
            <div className="space-y-2">
              <p className="text-sm text-text-secondary">欢迎来到，</p>
              <p className="font-display font-black text-3xl md:text-4xl text-[#403028] tracking-tight">
                不仅是爱
              </p>
              <p className="font-display font-black text-2xl text-[#F1E9DE] uppercase tracking-wide">
                NOT JUST LOVE
              </p>
              <p className="text-sm text-text-secondary italic">的真实世界。</p>
            </div>
            <button
              onClick={() => setView('home')}
              className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="w-3 h-3" /> 归水面 / Return to Surface
            </button>
          </motion.div>
        </div>
      </main>

      <footer className="border-t border-border-color py-12 px-8 md:px-24 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
        <div>© 2026 RELATIONSHIP DIVE STATION</div>
        <div className="mt-4 md:mt-0 flex gap-8">
          <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">ORIGNI</a>
          <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">DEEP RESONANCE CONFIRMATION</a>
          <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">CONTACT</a>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [currentLevel, setCurrentLevel] = useState<1 | 2 | 3>(1);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [showInterpretation, setShowInterpretation] = useState(false);
  const [history, setHistory] = useState<number[]>([]);

  const getNextQuestion = (level?: 1 | 2 | 3) => {
    const targetLevel = level || currentLevel;
    const pool = mockQuestions.filter(q => q.level === targetLevel);
    
    let next: Question;
    if (pool.length > 1) {
      const otherQuestions = pool.filter(q => q.id !== currentQuestion?.id);
      next = otherQuestions[Math.floor(Math.random() * otherQuestions.length)];
    } else {
      next = pool[0];
    }

    setCurrentQuestion(next);
    setShowFollowUp(false);
    setShowInterpretation(false);
    if (next) {
      setHistory(prev => [...prev, next.id]);
    }
  };

  useEffect(() => {
    if (view === 'play' && !currentQuestion) {
      getNextQuestion(1);
    }
  }, [view]);

  const handleLevelChange = (level: 1 | 2 | 3) => {
    setCurrentLevel(level);
    getNextQuestion(level);
  };

  if (view === 'home') {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col">
        {/* Header */}
        <header className="pt-12 px-8 md:px-24 flex justify-between items-baseline">
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-40">LOG: DEEP-DIVE-2026</div>
          <div className="text-right">
            <span className="block font-display font-extrabold text-2xl tracking-tighter text-text-primary">NOT JUST LOVE</span>
          </div>
        </header>

        {/* Hero Section */}
        <main className="flex-1 px-8 md:px-24 py-24 md:py-32 flex flex-col justify-center">
          <div className="max-w-4xl space-y-12">
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-xs text-accent-color uppercase tracking-widest"
              >
                RELATIONSHIP DIVE STATION PRESENTS
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col relative"
              >
                <h1 className="relative z-10 font-sans font-black text-6xl md:text-8xl tracking-tight text-[#403028]">
                  不仅是爱
                </h1>
                <div className="relative -mt-3 md:-mt-6 z-0 font-display font-black text-5xl md:text-7xl leading-none text-[#F1E9DE] uppercase tracking-wide">
                  NOT JUST LOVE
                </div>
              </motion.div>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-xl md:text-2xl text-text-secondary max-w-2xl leading-relaxed"
              >
                避开喧闹的浅滩碎浪，顺着洋流拽出真实的灵魂碰个杯。
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <button 
                onClick={() => setView('dive-intro')}
                className="group relative inline-flex items-center justify-center px-12 py-6 bg-text-primary text-white rounded-lg hover:bg-accent-color transition-all duration-300"
              >
                <span className="relative z-10 font-display font-bold text-xl md:text-2xl tracking-tight flex items-center gap-3">
                不仅是爱，点此下潜
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </motion.div>
          </div>

          {/* Editorial Grid Section */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 mt-32 border-t border-border-color pt-12">
            <div className="space-y-6 reveal-delay-1">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">01</span>
                <h2 className="font-display font-bold text-xl uppercase tracking-wider text-text-primary">源起 / The Origin</h2>
              </div>
              <p className="text-lg leading-relaxed text-text-primary">
                这一切始于社群里那句后缀："爱情也是这样～"。
              </p>
              <p className="text-sm text-text-secondary italic">
                但玩梗玩到最后，我产生了一个严肃的怀疑...
              </p>
              <button
                onClick={() => setView('origin')}
                className="font-mono text-xs uppercase tracking-widest text-accent-color hover:underline flex items-center gap-1 transition-opacity"
              >
                阅读故事 / Read Story <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-6 reveal-delay-2">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">02</span>
                <h2 className="font-display font-bold text-xl uppercase tracking-wider text-text-primary">深海共振确认 / DEEP RESONANCE CONFIRMATION</h2>
              </div>
              <p className="text-lg leading-relaxed text-text-primary">
              这是最终的身份验证。
              </p>
              <p className="text-sm text-text-secondary italic">
                摘下最后的面具，打破物理的边界。
              </p>
              <button
                onClick={() => setView('finale')}
                className="font-mono text-xs uppercase tracking-widest text-accent-color hover:underline flex items-center gap-1 transition-opacity"
              >
                深海终点 / View Finale <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-6 reveal-delay-3">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">03</span>
                <h2 className="font-display font-bold text-xl uppercase tracking-wider text-text-primary">联系 / Contact</h2>
              </div>
              <p className="text-lg leading-relaxed text-text-primary">
              坦诚是唯一的供氧方式。请确保在光线无法抵达的深处，与对方共同呼吸。
              </p>
              <p className="text-sm text-text-secondary italic">
              每一个信号，都是来自深海的真实回响。。
              </p>
              <button
                onClick={() => setView('message')}
                className="font-mono text-xs uppercase tracking-widest text-accent-color hover:underline flex items-center gap-1 transition-opacity"
              >
                投递漂流瓶 / DROP A BOTTLE <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </section>
        </main>

        <footer className="border-t border-border-color py-12 px-8 md:px-24 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
          <div>© 2026 RELATIONSHIP DIVE STATION</div>
          <div className="mt-4 md:mt-0 flex gap-8">
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">ORIGIN</a>
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">DEEP RESONANCE CONFIRMATION</a>
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">CONTACT</a>
          </div>
        </footer>
      </div>
    );
  }

  if (view === 'origin') {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col">
        {/* Header */}
        <header className="pt-12 px-8 md:px-24 flex justify-between items-baseline">
          <button
            onClick={() => setView('home')}
            className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-40 hover:opacity-100 transition-opacity flex items-center gap-2"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Dive Station
          </button>
          <div className="text-right">
            <span className="block font-display font-extrabold text-2xl tracking-tighter text-text-primary">NOT JUST LOVE</span>
          </div>
        </header>

        <main className="flex-1 px-8 md:px-24 py-24 md:py-32">
          {/* Title */}
          <div className="max-w-3xl space-y-4 mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs text-accent-color uppercase tracking-widest"
            >
              01 / The Origin
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans font-black text-4xl md:text-6xl tracking-tight text-[#403028] leading-tight"
            >
              不仅是爱 / Not Just Love
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black text-2xl md:text-3xl text-[#F1E9DE] uppercase tracking-wide -mt-2"
            >
              一场从"烂梗"开始的深海潜行
            </motion.div>
          </div>

          {/* Story Chapters */}
          <div className="max-w-2xl space-y-0">
            {/* Chapter 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-border-color py-16 space-y-6"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">ACT I</span>
                <h2 className="font-display font-bold text-xl uppercase tracking-wider text-text-primary">源起 / The Surface</h2>
              </div>
              <p className="text-lg leading-relaxed text-text-primary">
                这一切始于社群里那句没皮没脸的后缀："爱情也是这样～"。
              </p>
              <p className="text-base leading-relaxed text-text-secondary">
                无论是职场和老板的关系，还是吃饭口味的讨论，只要加上这五个字，万事皆可浪漫化。但玩梗玩到最后，我产生了一个严肃的怀疑：既然那套著名的"36道题"能让两个陌生人在短短一小时内产生深度的情感共振，那它凭什么不能把你的同事变成战友，把你的室友变成真实的人类，或者把你那关系微妙的父母，变成可以碰杯的酒友？
              </p>
            </motion.div>

            {/* Chapter 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-border-color py-16 space-y-6"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">ACT II</span>
                <h2 className="font-display font-bold text-xl uppercase tracking-wider text-text-primary">洞察 / The Current</h2>
              </div>
              <p className="text-lg leading-relaxed text-text-primary">
                现在的社交现状很分裂：大家都在互联网上大声密谋，却在现实饭桌上集体装死。
              </p>
              <p className="text-base leading-relaxed text-text-secondary">
                我们习惯了在朋友圈里互相点赞，却在对视超过三秒时感到局促。既然"相互打开"是爱情里的终极引力，那它也一定是所有深度关系里那股不可逆的深海潜流。与其在水面虚伪地踩水，不如顺着这股力量垂直下潜。
              </p>
            </motion.div>

            {/* Chapter 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-border-color py-16 space-y-6"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">ACT III</span>
                <h2 className="font-display font-bold text-xl uppercase tracking-wider text-text-primary">转化 / The Dive</h2>
              </div>
              <p className="text-lg leading-relaxed text-text-primary">
                于是有了《不仅是爱 / Not Just Love》。
              </p>
              <p className="text-base leading-relaxed text-text-secondary">
                通过解构阿瑟·亚伦(Arthur Aron)1997 年的心理实验，甩掉了黏糊糊的粉红滤镜，把它改造成了一套<span className="text-text-primary font-bold">「社交防弹衣脱卸指南」</span>。这不再仅仅是为了让你爱上某人，而是为了让你在这个充满塑料感的宇宙里，避开喧闹的浅滩碎浪，顺着洋流去拽出另一个真实的灵魂，碰个杯。
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-border-color pt-16"
            >
              <button
                onClick={() => setView('dive-intro')}
                className="group relative inline-flex items-center justify-center px-12 py-6 bg-text-primary text-white rounded-lg hover:bg-accent-color transition-all duration-300"
              >
                <span className="relative z-10 font-display font-bold text-xl md:text-2xl tracking-tight flex items-center gap-3">
                不仅是爱，点此下潜
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </motion.div>
          </div>
        </main>

        <footer className="border-t border-border-color py-12 px-8 md:px-24 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
          <div>© 2026 RELATIONSHIP DIVE STATION</div>
          <div className="mt-4 md:mt-0 flex gap-8">
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">ORIGIN</a>
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">DEEP RESONANCE CONFIRMATION</a>
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">CONTACT</a>
          </div>
        </footer>
      </div>
    );
  }

  if (view === 'finale') {
    return <FinaleView setView={setView} />;
  }

  if (view === 'message') {
    return <MessageView setView={setView} />;
  }

  if (view === 'dive-intro') {
    const levels = [
      {
        num: 1 as const,
        code: 'LEVEL 01',
        title: '浅滩：试探水温',
        pressure: '0-5米（刚没过脚踝）',
        action: '摘掉护目镜',
        description: '别再隔着那层名为"社交礼貌"的滤镜观察对方了。在浅滩区，我们要做的第一步是**"摘掉护目镜"**。虽然视线会有一瞬间的模糊，但只有这样，你才能不再只盯着那些社会标签，而是开始感受彼此最真实的气场。',
        instruction: '放弃完美的视觉预判，用本能去确认信号。',
        dark: false,
      },
      {
        num: 2 as const,
        code: 'LEVEL 02',
        title: '暗涌：洋流共振',
        pressure: '50-200米（光线消失边缘）',
        action: '卸下配重带',
        description: '这里的海水开始变得湍急，价值观的暗流在水下撕扯。别再试图用那些沉重的"社会逻辑"来稳住阵脚了，试着**"卸下你的配重带"**。放弃那种必须掌控全局的沉重感，让自己随波逐流。唯有失去重心，你才能感受到对方的频率。',
        instruction: '拒绝僵硬的稳定，在失重中寻找共鸣。',
        dark: false,
      },
      {
        num: 3 as const,
        code: 'LEVEL 03',
        title: '深海：灵魂高压',
        pressure: '1000米+（绝对黑暗区）',
        action: '丢掉氧气瓶',
        description: '这里是绝对的深渊，光线和退路都已不存在。在这个深度，任何自给自足的防御都毫无意义，你唯一能做的就是**"丢掉你的氧气瓶"**。不再独自呼吸，而是选择将生命交托给这场对话。在这里，坦诚是唯一的氧气。',
        instruction: '警告：这是终极交付，唯一的氧气源就是对方的坦诚。',
        dark: true,
      },
    ];

    return (
      <div className="min-h-screen bg-bg-primary flex flex-col">
        {/* Header */}
        <header className="pt-12 px-8 md:px-24 flex justify-between items-baseline">
          <button
            onClick={() => setView('home')}
            className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-40 hover:opacity-100 transition-opacity flex items-center gap-2"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Dive Station
          </button>
          <div className="text-right">
            <span className="block font-display font-extrabold text-2xl tracking-tighter text-text-primary">NOT JUST LOVE</span>
          </div>
        </header>

        <main className="flex-1 px-8 md:px-24 py-16 md:py-24">
          {/* Title */}
          <div className="max-w-3xl space-y-4 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs text-accent-color uppercase tracking-widest"
            >
              Dive Protocol / 深潜准备
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans font-black text-4xl md:text-6xl tracking-tight text-[#403028] leading-tight"
            >
              选择你的深度
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black text-2xl md:text-3xl text-[#F1E9DE] uppercase tracking-wide -mt-2"
            >
              CHOOSE YOUR DEPTH
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base text-text-secondary leading-relaxed max-w-xl"
            >
              每一层深度都对应一套不同的"防御卸除"协议。你可以从浅滩开始热身，也可以直接跳入深渊。
            </motion.p>
          </div>

          {/* Level Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
            {levels.map((level, index) => (
              <motion.div
                key={level.num}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-lg border p-8 md:p-10 flex flex-col gap-6 ${level.dark ? 'bg-text-primary border-text-primary text-white' : 'bg-bg-secondary border-border-color'}`}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-[10px] border px-2 py-0.5 rounded uppercase tracking-widest ${level.dark ? 'border-white/30 text-white/60' : 'border-border-color text-text-secondary'}`}>
                        {level.code}
                      </span>
                      <h2 className={`font-display font-bold text-lg md:text-xl tracking-tight ${level.dark ? 'text-white' : 'text-text-primary'}`}>
                        {level.title}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Pressure + Action */}
                <div className="grid grid-cols-1 gap-4">
                  <div className={`space-y-1 border-l-2 pl-4 ${level.dark ? 'border-white/20' : 'border-accent-color/30'}`}>
                    <div className={`font-mono text-[10px] uppercase tracking-widest ${level.dark ? 'text-white/50' : 'text-accent-color'}`}>水压监测</div>
                    <div className={`font-mono text-sm ${level.dark ? 'text-white/80' : 'text-text-primary'}`}>{level.pressure}</div>
                  </div>
                  <div className={`space-y-1 border-l-2 pl-4 ${level.dark ? 'border-white/20' : 'border-accent-color/30'}`}>
                    <div className={`font-mono text-[10px] uppercase tracking-widest ${level.dark ? 'text-white/50' : 'text-accent-color'}`}>防御动作</div>
                    <div className={`font-mono text-sm font-bold ${level.dark ? 'text-white' : 'text-text-primary'}`}>{level.action}</div>
                  </div>
                </div>

                {/* Description */}
                <p className={`text-sm leading-relaxed ${level.dark ? 'text-white/75' : 'text-text-secondary'}`}>
                  {level.description.replace(/\*\*/g, '')}
                </p>

                {/* Instruction + Button */}
                <div className={`flex flex-col items-start justify-between gap-4 pt-4 border-t ${level.dark ? 'border-white/10' : 'border-border-color/50'}`}>
                  <blockquote className={`text-sm italic leading-relaxed ${level.dark ? 'text-white/60' : 'text-text-secondary'}`}>
                    &gt; {level.instruction}
                  </blockquote>
                  <button
                    onClick={() => {
                      handleLevelChange(level.num);
                      setView('play');
                    }}
                    className={`shrink-0 flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-[10px] uppercase tracking-widest transition-all duration-300 ${level.dark ? 'bg-white text-text-primary hover:bg-accent-color hover:text-white' : 'bg-text-primary text-white hover:bg-accent-color'}`}
                  >
                    选择此深度 <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 pt-12 border-t border-border-color max-w-6xl"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <p className="text-sm text-text-secondary">
                不知道从哪里开始？先从浅滩热热身，慢慢下潜。
              </p>
              <button
                onClick={() => {
                  handleLevelChange(1);
                  setView('play');
                }}
                className="group inline-flex items-center justify-center px-10 py-5 bg-text-primary text-white rounded-lg hover:bg-accent-color transition-all duration-300"
              >
                <span className="font-display font-bold text-lg tracking-tight flex items-center gap-3">
                  从浅滩开始下潜
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </div>
          </motion.div>
        </main>

        <footer className="border-t border-border-color py-12 px-8 md:px-24 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
          <div>© 2024 Social Backdoor Laboratory</div>
          <div className="mt-4 md:mt-0 flex gap-8">
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">ORIGIN</a>
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">DEEP RESONANCE CONFIRMATION</a>
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">CONTACT</a>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col font-body overflow-hidden">
      {/* Header */}
      <header className="pt-12 px-8 md:px-24 flex justify-between items-baseline">
        <button 
          onClick={() => setView('home')}
          className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-40 hover:opacity-100 transition-opacity flex items-center gap-2"
        >
          <ArrowLeft className="w-3 h-3" /> Back to Dive Station
        </button>
        <div className="text-right">
          <span className="block font-display font-extrabold text-2xl tracking-tighter text-text-primary">NOT JUST LOVE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-8 relative">
        <AnimatePresence mode="wait">
          {currentQuestion && (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl bg-bg-secondary rounded-lg p-12 md:p-20 flex flex-col justify-between border border-border-color shadow-sm relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="flex flex-wrap gap-2">
                  {currentQuestion.scene_tags.map(tag => (
                    <span key={tag} className="font-mono text-[10px] border border-border-color px-2 py-0.5 rounded text-text-secondary uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="font-mono text-xs text-accent-color">
                  EXP. #{String(currentQuestion.id).padStart(3, '0')}
                </div>
              </div>

              <div className="mb-12">
                <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight tracking-tight text-text-primary">
                  {currentQuestion.content}
                </h2>
              </div>

              <div className="flex items-center justify-between pt-12 border-t border-border-color/50">
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div 
                      key={i} 
                      className={`w-2 h-2 rounded-full ${i <= currentQuestion.difficulty_score ? 'bg-accent-color' : 'bg-border-color'}`} 
                    />
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setShowFollowUp(!showFollowUp)}
                    className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <Info className="w-4 h-4" />
                    潜流追踪 / Follow-up
                  </button>
                  <button
                    onClick={() => setShowInterpretation(!showInterpretation)}
                    className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-[0.15em] text-text-secondary/60 hover:text-text-secondary transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                    解析
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Follow-up Panel */}
        <AnimatePresence>
          {showFollowUp && currentQuestion && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="w-full max-w-2xl mt-4"
            >
              <div className="bg-white/30 backdrop-blur-sm border border-border-color rounded-lg p-6">
                <div className="space-y-2">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-color">潜流追踪 / Follow-up</h4>
                  <p className="text-text-primary text-sm italic leading-relaxed">
                    "{currentQuestion.follow_up}"
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interpretation Panel */}
        <AnimatePresence>
          {showInterpretation && currentQuestion && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="w-full max-w-2xl mt-4"
            >
              <div className="bg-white/30 backdrop-blur-sm border border-border-color rounded-lg p-6">
                <div className="space-y-2">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-color">解析 / Interpretation</h4>
                  <p className="text-text-primary text-sm leading-relaxed">
                    {currentQuestion.interpretation}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Controls */}
      <footer className="p-12 space-y-10">
        <div className="flex items-center gap-6 max-w-xl mx-auto">
          <button 
            onClick={() => getNextQuestion()}
            className="flex-1 py-6 bg-text-primary hover:bg-accent-color text-white font-display font-bold text-xl rounded-lg shadow-sm flex items-center justify-center gap-3 transition-all duration-300 active:scale-95"
          >
            继续下潜 / KEEP DIVING <ArrowRight className="w-6 h-6" />
          </button>
          <button 
            onClick={() => {
              setHistory([]);
              getNextQuestion(currentLevel);
            }}
            className="w-20 py-6 bg-transparent border border-border-color rounded-lg flex items-center justify-center hover:border-text-primary hover:text-text-primary transition-all duration-300 group"
          >
            <RotateCcw className="w-6 h-6 text-text-secondary group-hover:text-text-primary transition-colors" />
          </button>
        </div>
      </footer>
    </div>
  );
}
