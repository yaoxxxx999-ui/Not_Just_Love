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

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [currentLevel, setCurrentLevel] = useState<1 | 2 | 3>(1);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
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
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-40">PROJECT CODE: NJL-2024</div>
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
                Social Backdoor Laboratory Presents
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold text-6xl md:text-8xl leading-[0.9] tracking-tighter text-text-primary"
              >
                撕破虚伪<br />触达真实
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-xl md:text-2xl text-text-secondary max-w-2xl leading-relaxed"
              >
                超越日常寒暄，开启一场通往灵魂深处的对话实验。
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <button 
                onClick={() => setView('play')}
                className="group relative inline-flex items-center justify-center px-12 py-6 bg-text-primary text-white rounded-lg hover:bg-accent-color transition-all duration-300"
              >
                <span className="relative z-10 font-display font-bold text-xl md:text-2xl tracking-tight flex items-center gap-3">
                  开始实验 / START EXPERIENCE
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
                但玩梗玩到最后，我们产生了一个严肃的怀疑...
              </p>
            </div>
            <div className="space-y-6 reveal-delay-2">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">02</span>
                <h2 className="font-display font-bold text-xl uppercase tracking-wider text-text-primary">目的 / Purpose</h2>
              </div>
              <p className="text-lg leading-relaxed text-text-primary">
                通过分级式的问题设计，逐步卸下社交防备。
              </p>
              <p className="text-sm text-text-secondary italic">
                从轻度破冰到灵魂拷问，重新定义连接。
              </p>
            </div>
            <div className="space-y-6 reveal-delay-3">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs border border-border-color px-2 py-0.5 rounded">03</span>
                <h2 className="font-display font-bold text-xl uppercase tracking-wider text-text-primary">协议 / Protocol</h2>
              </div>
              <p className="text-lg leading-relaxed text-text-primary">
                真诚是唯一的入场券。请确保在一个安全的环境下进行。
              </p>
              <p className="text-sm text-text-secondary italic">
                每一个回答都值得被温柔对待。
              </p>
            </div>
          </section>
        </main>

        <footer className="border-t border-border-color py-12 px-8 md:px-24 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
          <div>© 2024 Social Backdoor Laboratory</div>
          <div className="mt-4 md:mt-0 flex gap-8">
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">About</a>
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">Protocol</a>
            <a href="#" className="hover:opacity-100 transition-opacity text-text-secondary">Community</a>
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
          <ArrowLeft className="w-3 h-3" /> Back to Lab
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
                <button 
                  onClick={() => setShowInterpretation(!showInterpretation)}
                  className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors"
                >
                  <Info className="w-4 h-4" />
                  {showInterpretation ? 'Hide Analysis' : 'Show Analysis'}
                </button>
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
              className="w-full max-w-2xl mt-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/30 backdrop-blur-sm border border-border-color rounded-lg p-8">
                <div className="space-y-3">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-color">AI Interpretation</h4>
                  <p className="text-text-primary text-sm leading-relaxed">
                    {currentQuestion.interpretation}
                  </p>
                </div>
                <div className="space-y-3 md:border-l md:border-border-color md:pl-8">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-color">Follow-up</h4>
                  <p className="text-text-primary text-sm italic leading-relaxed">
                    “{currentQuestion.follow_up}”
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Controls */}
      <footer className="p-12 space-y-10">
        <div className="flex justify-center gap-4">
          {[
            { l: 1, t: 'L1 破冰' },
            { l: 2, t: 'L2 进阶' },
            { l: 3, t: 'L3 灵魂' }
          ].map(btn => (
            <button 
              key={btn.l}
              onClick={() => handleLevelChange(btn.l as 1 | 2 | 3)}
              className={`px-8 py-3 rounded-lg text-[10px] font-mono uppercase tracking-[0.2em] transition-all duration-300 border ${currentLevel === btn.l ? 'bg-text-primary text-white border-text-primary' : 'bg-transparent text-text-secondary border-border-color hover:border-text-primary hover:text-text-primary'}`}
            >
              {btn.t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6 max-w-xl mx-auto">
          <button 
            onClick={() => getNextQuestion()}
            className="flex-1 py-6 bg-text-primary hover:bg-accent-color text-white font-display font-bold text-xl rounded-lg shadow-sm flex items-center justify-center gap-3 transition-all duration-300 active:scale-95"
          >
            下一题 / NEXT QUESTION <ArrowRight className="w-6 h-6" />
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
