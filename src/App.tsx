/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, Zap, Sprout, Gamepad2, FileText, ChevronLeft, HelpCircle } from 'lucide-react';
import ElectricitySection from './components/ElectricitySection';
import PlantsSection from './components/PlantsSection';
import TriviaSection from './components/TriviaSection';
import PracticeExam from './components/PracticeExam';

type TabType = 'home' | 'electricity' | 'plants' | 'trivia' | 'exam';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex flex-col font-sans">
      {/* Decorative top stripe */}
      <div className="h-3 bg-[#2D3436]" />

      {/* Main Brand App Header */}
      <header className="bg-white border-b-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] rounded-2xl m-4 md:m-6 p-6 print:hidden">
        <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-right">
            <div className="w-14 h-14 bg-[#FF7675] border-4 border-[#2D3436] flex items-center justify-center rounded-xl shadow-[4px_4px_0px_0px_#2D3436] shrink-0">
              <span className="text-white font-black text-2xl animate-bounce">🚀</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-[#2D3436]">
                חוקרי המדע: כיתה ג'
              </h1>
              <p className="text-sm text-[#636E72] font-extrabold mt-0.5">
                מרכז הלמידה החווייתי למבחן המסכם • חשמל, מעגלים ועולם הצמחים
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-xs font-bold text-[#636E72] uppercase">סיווג כיתה</div>
              <div className="text-xl font-black text-[#0984E3]">כיתה ג׳ האלופה</div>
            </div>
            <div className="w-[4px] h-10 bg-[#2D3436]"></div>
            <div className="text-center">
              <div className="text-xs font-bold text-[#636E72] uppercase">חומר לימוד</div>
              <div className="text-xl font-black text-[#6C5CE7]">מלא ומדויק</div>
            </div>
          </div>
        </div>
      </header>

      {/* Primary Tab Navigation links */}
      <nav className="mx-4 md:mx-6 mb-2 sticky top-0 z-40 print:hidden">
        <div className="w-full max-w-6xl mx-auto flex overflow-x-auto gap-3 py-2 no-scrollbar scroll-smooth">
          
          <button
            onClick={() => setActiveTab('home')}
            id="btn-tab-home"
            className={`px-5 py-3 rounded-xl text-xs font-black shrink-0 transition-all border-4 border-[#2D3436] ${
              activeTab === 'home'
                ? 'bg-[#2D3436] text-white shadow-[4px_4px_0px_0px_#FF7675]'
                : 'bg-white text-[#2D3436] hover:bg-[#F0F4F8] shadow-[4px_4px_0px_0px_#2D3436]'
            }`}
          >
            🏠 דף הבית המדעי
          </button>

          <button
            onClick={() => setActiveTab('electricity')}
            id="btn-tab-electricity"
            className={`px-5 py-3 rounded-xl text-xs font-black shrink-0 transition-all flex items-center gap-2 border-4 border-[#2D3436] ${
              activeTab === 'electricity'
                ? 'bg-[#FDCB6E] text-[#2D3436] shadow-[4px_4px_0px_0px_#2D3436]'
                : 'bg-white text-[#2D3436] hover:bg-[#F0F4F8] shadow-[4px_4px_0px_0px_#2D3436]'
            }`}
          >
            <Zap className="h-4 w-4 shrink-0 stroke-[3]" />
            חלק א׳: עולם החשמל
          </button>

          <button
            onClick={() => setActiveTab('plants')}
            id="btn-tab-plants"
            className={`px-5 py-3 rounded-xl text-xs font-black shrink-0 transition-all flex items-center gap-2 border-4 border-[#2D3436] ${
              activeTab === 'plants'
                ? 'bg-[#55E6C1] text-[#2D3436] shadow-[4px_4px_0px_0px_#2D3436]'
                : 'bg-white text-[#2D3436] hover:bg-[#F0F4F8] shadow-[4px_4px_0px_0px_#2D3436]'
            }`}
          >
            <Sprout className="h-4 w-4 shrink-0 stroke-[3]" />
            חלק ב׳: עולם הצמחים והזרעים
          </button>

          <button
            onClick={() => setActiveTab('trivia')}
            id="btn-tab-trivia"
            className={`px-5 py-3 rounded-xl text-xs font-black shrink-0 transition-all flex items-center gap-2 border-4 border-[#2D3436] ${
              activeTab === 'trivia'
                ? 'bg-[#FD79A8] text-[#2D3436] shadow-[4px_4px_0px_0px_#2D3436]'
                : 'bg-white text-[#2D3436] hover:bg-[#F0F4F8] shadow-[4px_4px_0px_0px_#2D3436]'
            }`}
          >
            <Gamepad2 className="h-4 w-4 shrink-0 stroke-[3]" />
            משחק הטריוויה הגדול 🏆
          </button>

          <button
            onClick={() => setActiveTab('exam')}
            id="btn-tab-exam"
            className={`px-5 py-3 rounded-xl text-xs font-black shrink-0 transition-all flex items-center gap-2 border-4 border-[#2D3436] ${
              activeTab === 'exam'
                ? 'bg-[#6C5CE7] text-white shadow-[4px_4px_0px_0px_#2D3436]'
                : 'bg-white text-[#2D3436] hover:bg-[#F0F4F8] shadow-[4px_4px_0px_0px_#2D3436]'
            }`}
          >
            <FileText className="h-4 w-4 shrink-0 stroke-[3]" />
            סימולטור מבחן ומדריך הורים 📝
          </button>

        </div>
      </nav>

      {/* Main Content Pane */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6">
        
        {/* Render HOME Tab view */}
        {activeTab === 'home' && (
          <div className="space-y-10 fade-in">
            {/* Elegant Display Banner - Symmetrical Neo-brutalist styling */}
            <div className="bg-white border-4 border-[#2D3436] rounded-3xl p-8 text-[#2D3436] shadow-[10px_10px_0px_0px_#2D3436] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="absolute top-0 right-0 transform translate-x-10 -translate-y-10 opacity-5 text-9xl font-black">?</div>
              
              <div className="space-y-4 max-w-xl z-10 text-right">
                <span className="bg-[#55E6C1] text-[#2D3436] border-2 border-[#2D3436] text-[11px] font-black px-3.5 py-1.5 rounded-full inline-block shadow-[2px_2px_0px_0px_#2D3436]">
                  הצלחה מובטחת במבחן המדעי! 🎓
                </span>
                <h2 className="text-3xl md:text-5xl font-black leading-tight">
                  מוכנים ללמוד ולנצח <br />
                  <span className="text-[#0984E3] underline decoration-4 decoration-[#FF7675]">בדרך הגאומטרית והכיפית!</span>
                </h2>
                <p className="text-[#2D3436] text-sm md:text-base leading-relaxed font-bold opacity-90">
                  הכנו עבורכם סיכומים אינטראקטיביים עם פינות מעבדה מדליקות, חקר מעגלים חשמליים, הרכבת חלקי זרעים מגוונים, ומשחקי טריוויה חווייתיים שיקנו לכם גביע מנצחים ותעודת מומחה רשמית מעוצבת.
                </p>
                
                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    onClick={() => setActiveTab('electricity')}
                    id="btn-home-start-elec"
                    className="bg-[#FDCB6E] hover:bg-yellow-400 text-[#2D3436] border-4 border-[#2D3436] font-black text-xs px-6 py-3.5 rounded-xl transition-all shadow-[4px_4px_0px_0px_#2D3436] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#2D3436] active:translate-y-[2px]"
                  >
                    התחל לחקור חשמל ⚡
                  </button>
                  <button
                    onClick={() => setActiveTab('trivia')}
                    id="btn-home-start-trivia"
                    className="bg-[#FD79A8] hover:bg-pink-400 text-[#2D3436] border-4 border-[#2D3436] font-black text-xs px-6 py-3.5 rounded-xl transition-all shadow-[4px_4px_0px_0px_#2D3436] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#2D3436] active:translate-y-[2px]"
                  >
                    משחק הטריוויה המלא 🏆
                  </button>
                </div>
              </div>

              {/* Symmetrical block representing science elements */}
              <div className="relative shrink-0 w-44 h-44 md:w-52 md:h-52 hidden sm:flex items-center justify-center bg-[#FF7675] rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436]">
                <span className="text-8xl scale-110">💡</span>
                <span className="absolute -top-3 -right-3 text-3xl p-1 bg-white border-2 border-[#2D3436] rounded-lg">✨</span>
                <span className="absolute -bottom-3 -left-3 text-3xl p-1 bg-white border-2 border-[#2D3436] rounded-lg">🌱</span>
              </div>
            </div>

            {/* Quick Curriculum Modules Grid */}
            <div className="space-y-4">
              <h3 className="text-xl font-black text-[#2D3436] border-r-4 border-[#2D3436] pr-3">הנושאים של המבחן (בהתאם לסיכום המצורף):</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Curriculum Module 1: Electricity */}
                <div 
                  onClick={() => setActiveTab('electricity')}
                  id="card-home-elec"
                  className="bg-white p-6 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#FDCB6E] transition-all cursor-pointer hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_#FDCB6E] flex flex-col justify-between group"
                >
                  <div className="space-y-4 text-right">
                    <div className="w-12 h-12 bg-[#FDCB6E] rounded-xl border-4 border-[#2D3436] flex items-center justify-center text-2xl font-bold font-mono shadow-[2px_2px_0px_0px_#2D3436]">
                      🔌
                    </div>
                    <h4 className="text-xl font-black text-[#2D3436]">חלק א׳: חשמל ומעגלים חשמליים</h4>
                    <p className="text-xs md:text-sm text-[#636E72] leading-relaxed font-bold">
                      תחנות חשמל לייצור זרם, שימוש בטוח בסוללות ניידות, בנייה והפעלה של מעגלים חשמליים סגורים ופתוחים, וזיהוי חומרים מוליכים ומבודדים בטבע.
                    </p>
                  </div>
                  <div className="text-[#2D3436] text-xs font-black pt-5 flex items-center gap-1 group-hover:translate-x-[-4px] transition-transform">
                    <span>כנסו למעבדת החשמל הניסויית</span>
                    <ChevronLeft className="h-4 w-4 stroke-[3]" />
                  </div>
                </div>

                {/* Curriculum Module 2: Plant Life */}
                <div 
                  onClick={() => setActiveTab('plants')}
                  id="card-home-plants"
                  className="bg-white p-6 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#55E6C1] transition-all cursor-pointer hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_#55E6C1] flex flex-col justify-between group"
                >
                  <div className="space-y-4 text-right">
                    <div className="w-12 h-12 bg-[#55E6C1] rounded-xl border-4 border-[#2D3436] flex items-center justify-center text-2xl font-bold font-mono shadow-[2px_2px_0px_0px_#2D3436]">
                      🌱
                    </div>
                    <h4 className="text-xl font-black text-[#2D3436]">חלק ב׳: עולם הצמחים והזרעים</h4>
                    <p className="text-xs md:text-sm text-[#636E72] leading-relaxed font-bold">
                      נתמקד בפעילויות השורש (יציבות וספיגה), הגבעול (הולכה), העלים (ייצור מזון בפוטוסינתזה), חלקי הזרע הסודיים (קליפה, מלאי מזון, עובר), ונביטת הזרע.
                    </p>
                  </div>
                  <div className="text-[#2D3436] text-xs font-black pt-5 flex items-center gap-1 group-hover:translate-x-[-4px] transition-transform">
                    <span>סקרו את עולם הצמחים וההרכבות</span>
                    <ChevronLeft className="h-4 w-4 stroke-[3]" />
                  </div>
                </div>

              </div>
            </div>

            {/* Educational Quote / Motivation panel */}
            <div className="bg-[#6C5CE7]/10 border-4 border-[#2D3436] p-6 rounded-3xl flex items-start gap-4 text-right shadow-[6px_6px_0px_0px_#2D3436]">
              <span className="text-4xl bg-white border-2 border-[#2D3436] p-1 rounded-xl">🧐</span>
              <div className="space-y-1">
                <h4 className="text-sm font-black text-[#6C5CE7] uppercase tracking-wider">עצה של מדענים אמיתיים לכיתה ג׳:</h4>
                <p className="text-xs md:text-sm text-[#2D3436] font-bold leading-relaxed">
                  זכרו שלמידה היא כמו בניית מעגל חשמלי: כל מושג שאתם מבינים הוא כמו סגירת עוד מתג במעגל. ברגע שהבנתם הכל בצורה חווייתית ולא רק בשינון, הנורה בראש שלכם תאיר לנצח!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab content routing triggers */}
        {activeTab === 'electricity' && <ElectricitySection />}
        {activeTab === 'plants' && <PlantsSection />}
        {activeTab === 'trivia' && <TriviaSection />}
        {activeTab === 'exam' && <PracticeExam />}

      </main>

      {/* Footer copyright */}
      <footer className="bg-[#2D3436] text-white p-6 rounded-3xl m-4 md:m-6 flex flex-col md:flex-row justify-between items-center gap-4 print:hidden border-4 border-[#2D3436]">
        <div className="flex items-center gap-4">
          <div className="h-4 w-48 sm:w-64 bg-[#636E72] rounded-full overflow-hidden border-2 border-white">
            <div className="h-full w-[100%] bg-[#55E6C1]"></div>
          </div>
          <span className="font-extrabold text-xs">הכנה 100% מושלמת למבחן!</span>
        </div>
        <div className="text-xs font-bold text-slate-300">
          חומר מותאם לעמודי הספר (76-117) • בית ספר יסודי כיתה ג'
        </div>
      </footer>
    </div>
  );
}
