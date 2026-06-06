/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Zap, Battery, Lightbulb, Play, RotateCcw, HelpCircle, Check, HelpCircleIcon } from 'lucide-react';
import { FLASHCARDS } from '../data';
import { Flashcard } from '../types';

export default function ElectricitySection() {
  // Sandbox state
  const [wireMaterial, setWireMaterial] = useState<'copper' | 'rubber'>('copper');
  const [switchState, setSwitchState] = useState<'open' | 'closed'>('closed');
  const [hasBattery, setHasBattery] = useState<boolean>(true);

  // Flashcards state
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});

  const electricityCards = FLASHCARDS.filter((card) => card.category === 'electricity');

  // Circuit condition check
  const isCircuitClosed = switchState === 'closed' && wireMaterial === 'copper' && hasBattery;

  const handleCardClick = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleHint = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setShowHint((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-12 fade-in">
      {/* Header Splash - Symmetrical Neo-brutalist banner */}
      <div className="bg-[#FDCB6E] rounded-3xl p-6 md:p-8 text-[#2D3436] border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 opacity-15 text-9xl font-black">⚡</div>
        <div className="relative z-10 max-w-2xl text-right">
          <span className="bg-white text-[#2D3436] border-2 border-[#2D3436] text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block">
            חלק א' בספר הלימוד (עמ' 76-87)
          </span>
          <h2 className="text-2xl md:text-4xl font-black mt-4 mb-2 flex items-center gap-3">
            <Zap className="h-8 w-8 text-[#2D3436] shrink-0 stroke-[3] animate-bounce" />
            עולם החשמל והמעגלים
          </h2>
          <p className="text-xs md:text-sm text-[#2D3436] font-bold leading-relaxed">
            בואו נחקור איך חשמל נוצר וזורם, מה ההבדל בין מעגלים פתוחים לסגורים, ונגלה אילו חומרים נותנים לחשמל לעבור (מוליכים) ואילו חוסמים אותו (מבודדים)!
          </p>
        </div>
      </div>

      {/* Grid: 2 columns in large screens, 1 column otherwise */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Visual Lab Sandbox */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436]">
          <div className="mb-4 text-right">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-[#FDCB6E] border-2 border-[#2D3436] text-xl rounded-xl shadow-[2px_2px_0px_0px_#2D3436]">🔬</span>
              <h3 className="text-lg md:text-xl font-black text-[#2D3436]">המעבדה הניסויית: הרכבת מעגל חשמלי</h3>
            </div>
            <p className="text-xs text-[#636E72] mt-2 font-bold">
              שנו את החלקים במעגל וראו מתי הנורה תתחיל להאיר!
            </p>
          </div>

          {/* Interactive Circuit Visualization Canvas */}
          <div className="relative bg-[#2D3436] rounded-2xl p-6 aspect-[16/9] flex flex-col items-center justify-between overflow-hidden border-4 border-[#2D3436] shadow-inner">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
            
            {/* Live Indicator Lamp Status */}
            <div className="text-center z-10">
              <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black border-2 ${
                isCircuitClosed ? 'bg-[#55E6C1] text-[#2D3436] border-[#2D3436]' : 'bg-[#FF7675] text-[#2D3436] border-[#2D3436]'
              }`}>
                <span className={`h-2.5 w-2.5 rounded-full ${isCircuitClosed ? 'bg-[#2D3436] animate-ping' : 'bg-[#2D3436]'}`}></span>
                {isCircuitClosed ? 'מעגל חשמלי סגור (החשמל זורם!)' : 'מעגל חשמלי פתוח (אין זרם)'}
              </span>
            </div>

            {/* Circuit layout schematic (CSS built representations) */}
            <div className="w-full max-w-md h-44 relative flex items-center justify-between mt-4 z-10">
              
              {/* Central Wire Loop drawing (Visual flowing lines) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ direction: 'ltr' }}>
                {/* Loop Wire Base Line */}
                <rect 
                  x="10%" y="25%" width="80%" height="50%" 
                  fill="none" 
                  stroke={wireMaterial === 'copper' ? '#E17055' : '#7F8C8D'} 
                  strokeWidth="8" 
                  rx="15"
                />
                
                {/* Flowing electrons visual effect when closed */}
                {isCircuitClosed && (
                  <rect 
                    x="10%" y="25%" width="80%" height="50%" 
                    fill="none" 
                    stroke="#F1C40F" 
                    strokeWidth="4" 
                    strokeDasharray="14 10"
                    className="animate-[dash_1.5s_linear_infinite]"
                    rx="15"
                    style={{
                      animation: 'dash 2s linear infinite'
                    }}
                  />
                )}
                
                <style>{`
                  @keyframes dash {
                    to {
                      stroke-dashoffset: -40;
                    }
                  }
                `}</style>
              </svg>

              {/* Component 1: Battery (Left) */}
              <div className="absolute left-[2%] top-[35%] flex flex-col items-center">
                <button 
                  onClick={() => setHasBattery(!hasBattery)}
                  id="btn-toggle-battery"
                  className={`p-3 rounded-xl transition-all border-4 flex flex-col items-center justify-center gap-1 shadow-[3px_3px_0px_0px_#2D3436] ${
                    hasBattery ? 'bg-[#74B9FF] border-[#2D3436] text-[#2D3436]' : 'bg-[#2D3436] border-dashed border-[#636E72] text-[#636E72]'
                  }`}
                  title="לחצו כדי לנתק/לחבר את הסוללה"
                >
                  {hasBattery ? (
                    <>
                      <Battery className="h-8 w-8 text-[#2D3436] stroke-[2.5]" />
                      <span className="text-[10px] font-black">סוללה (🔋)</span>
                    </>
                  ) : (
                    <>
                      <Battery className="h-8 w-8 text-[#636E72] opacity-40 stroke-[2]" />
                      <span className="text-[10px] font-black">אין סוללה</span>
                    </>
                  )}
                </button>
                <span className="text-[9px] text-[#DFE6E9] font-bold mt-1">מקור האנרגיה</span>
              </div>

              {/* Component 2: Lamp (Middle-Top or Right) */}
              <div className="absolute right-[2%] top-[35%] flex flex-col items-center">
                <div className={`p-4 rounded-full transition-all duration-300 border-4 border-[#2D3436] shadow-[3px_3px_0px_0px_#2D3436] ${
                  isCircuitClosed ? 'bg-[#FFEAA7] ring-4 ring-yellow-400/20' : 'bg-[#2D3436]'
                }`}>
                  <Lightbulb className={`h-10 w-10 transition-all stroke-[2.5] ${
                    isCircuitClosed ? 'text-[#D63031] drop-shadow-[0_0_15px_rgba(253,224,71,1)] animate-bounce' : 'text-[#636E72]'
                  }`} />
                </div>
                <span className="text-[10px] font-black text-white mt-1">נורת הצרכן 💡</span>
                <span className="text-[9px] text-[#DFE6E9] font-bold">מאירה כשסגור</span>
              </div>

              {/* Component 3: Switch/Mepesak (Bottom center) */}
              <div className="absolute left-[30%] right-[30%] -bottom-[5%] flex flex-col items-center">
                <button
                  onClick={() => setSwitchState(switchState === 'open' ? 'closed' : 'open')}
                  id="btn-toggle-switch"
                  className={`px-3 py-1.5 rounded-xl border-4 transition-all flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#2D3436] ${
                    switchState === 'closed' 
                      ? 'bg-[#55E6C1] border-[#2D3436] text-[#2D3436]' 
                      : 'bg-[#FF7675] border-[#2D3436] text-[#2D3436]'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2D3436]" />
                  <span className="text-[11px] font-black">
                    מפסק: {switchState === 'closed' ? 'מחובר (סגור)' : 'מורם (פתוח)'}
                  </span>
                </button>
                <span className="text-[9px] text-[#DFE6E9] font-bold mt-1">שולט במרווח</span>
              </div>

              {/* Material wire badge (Top Center code) */}
              <div className="absolute left-[30%] right-[30%] top-[-8%] flex flex-col items-center">
                <div className="bg-[#2D3436] px-3 py-1.5 rounded-xl border-2 border-[#636E72] flex items-center gap-1">
                  <span className="text-[10px] font-black text-[#DFE6E9]">
                    חוטי הולכה: <strong className={wireMaterial === 'copper' ? 'text-[#FDCB6E]' : 'text-[#7F8C8D]'}>
                      {wireMaterial === 'copper' ? 'נחושת (מתכת)' : 'גומי (מבודד)'}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Light halos visual effect overlay */}
            {isCircuitClosed && (
              <div className="absolute bottom-4 left-4 right-4 bg-[#55E6C1] border-2 border-[#2D3436] p-2.5 rounded-xl flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_#2D3436]">
                <Check className="h-5 w-5 text-[#2D3436] shrink-0 stroke-[3]" />
                <p className="text-xs text-[#2D3436] text-center font-black">
                  כל הכבוד! הנחושת המוליכה מאפשרת זרם חשמלי רציף, והנורה דולקת!
                </p>
              </div>
            )}

            {!isCircuitClosed && (
              <div className="absolute bottom-4 left-4 right-4 bg-[#FF7675] border-2 border-[#2D3436] p-2.5 rounded-xl flex items-center gap-2 justify-center shadow-[3px_3px_0px_0px_#2D3436]">
                <span className="text-sm">⚠️</span>
                <p className="text-xs text-[#2D3436] text-center font-black">
                  {!hasBattery ? (
                    <span>מקור האנרגיה מנותק! אין סוללה שתדחוף את זרם החשמל.</span>
                  ) : wireMaterial === 'rubber' ? (
                    <span>הגומי הוא חומר מבודד שחוסם את החשמל! שנו לנחושת.</span>
                  ) : (
                    <span>המפסק פתוח ומנתק את הרצף! סגרו את המפסק.</span>
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Sandbox controls panel */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F0F4F8] p-4 rounded-2xl border-4 border-[#2D3436]">
            {/* Control 1: Material */}
            <div className="space-y-1.5 text-right">
              <label className="text-xs font-black text-[#2D3436]">בחר חומר לחוטי המעגל:</label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => setWireMaterial('copper')}
                  id="btn-wire-copper"
                  className={`py-1.5 px-1 text-center rounded-xl text-xs font-black border-2 transition-all shadow-[2px_2px_0px_0px_#2D3436] ${
                    wireMaterial === 'copper' 
                      ? 'bg-[#FFEAA7] border-[#2D3436] text-[#2D3436]' 
                      : 'bg-white border-[#2D3436] text-[#2D3436] hover:bg-slate-50'
                  }`}
                >
                  נחושת ⚡
                </button>
                <button
                  onClick={() => setWireMaterial('rubber')}
                  id="btn-wire-rubber"
                  className={`py-1.5 px-1 text-center rounded-xl text-xs font-black border-2 transition-all shadow-[2px_2px_0px_0px_#2D3436] ${
                    wireMaterial === 'rubber' 
                      ? 'bg-[#7F8C8D] border-[#2D3436] text-white' 
                      : 'bg-white border-[#2D3436] text-[#2D3436] hover:bg-slate-50'
                  }`}
                >
                  גומי 🔌
                </button>
              </div>
            </div>

            {/* Control 2: Switch */}
            <div className="space-y-1.5 text-right">
              <label className="text-xs font-black text-[#2D3436]">מצב המפסק (המתג):</label>
              <button
                onClick={() => setSwitchState(switchState === 'open' ? 'closed' : 'open')}
                id="btn-toggle-switch-pnl"
                className={`w-full py-1.5 px-2 rounded-xl text-xs font-black border-2 transition-all text-center shadow-[2px_2px_0px_0px_#2D3436] ${
                  switchState === 'closed'
                    ? 'bg-[#55E6C1] border-[#2D3436] text-[#2D3436]'
                    : 'bg-[#FF7675] border-[#2D3436] text-[#2D3436]'
                }`}
              >
                {switchState === 'closed' ? '🔓 פתח מעגל (נתק)' : '🔒 סגור מעגל (רצף)'}
              </button>
            </div>

            {/* Control 3: Battery */}
            <div className="space-y-1.5 text-right">
              <label className="text-xs font-black text-[#2D3436]">סוללה (מקור כוח):</label>
              <button
                onClick={() => setHasBattery(!hasBattery)}
                id="btn-toggle-battery-pnl"
                className={`w-full py-1.5 px-2 rounded-xl text-xs font-black border-2 transition-all text-center shadow-[2px_2px_0px_0px_#2D3436] ${
                  hasBattery
                    ? 'bg-[#74B9FF] border-[#2D3436] text-[#2D3436]'
                    : 'bg-white border-[#2D3436] text-[#636E72]'
                }`}
              >
                {hasBattery ? '🔋 נתק סוללה' : '🔋 חבר סוללה'}
              </button>
            </div>
          </div>
        </div>

        {/* Study Cards Flashcards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#FFEAA7] p-4 rounded-2xl border-4 border-[#2D3436] shadow-[4px_4px_0px_0px_#2D3436] text-right">
            <h4 className="text-sm font-black text-[#2D3436] flex items-center gap-1.5">
              <span>🗂️</span>
              כרטיסיות סיכום מהיר למבחן
            </h4>
            <p className="text-xs text-[#2D3436] font-bold mt-1">
              לחצו על כרטיסייה על מנת להפוך אותה וללמוד תשובה מהסיכום הראשי!
            </p>
          </div>

          <div className="space-y-3">
            {electricityCards.map((card, idx) => {
              const isFlipped = flippedCards[card.id] || false;
              const hasHint = showHint[card.id] || false;

              return (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  id={`flashcard-electricity-${card.id}`}
                  className={`p-5 rounded-2xl border-4 border-[#2D3436] transition-all cursor-pointer select-none relative overflow-hidden text-right shadow-[5px_5px_0px_0px_#2D3436] ${
                    isFlipped 
                      ? 'bg-[#2D3436] text-white' 
                      : 'bg-white text-[#2D3436] hover:bg-slate-50'
                  }`}
                >
                  {/* Category Accent Stripe */}
                  <div className={`absolute top-0 right-0 left-0 h-2 ${isFlipped ? 'bg-[#FDCB6E]' : 'bg-[#FDCB6E]'}`} />

                  <div className="flex justify-between items-start pt-2">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-lg border-2 border-[#2D3436] bg-[#F0F4F8] text-[#2D3436]">
                      שאלה {idx + 1}
                    </span>
                    {card.hint && !isFlipped && (
                      <button
                        onClick={(e) => toggleHint(e, card.id)}
                        id={`btn-hint-electricity-${card.id}`}
                        className="text-[11px] font-black text-[#2D3436] bg-[#FFEAA7] border-2 border-[#2D3436] px-2 py-0.5 rounded-lg flex items-center gap-1 hover:bg-yellow-200"
                        title="צריכים רמז?"
                      >
                        <HelpCircle className="h-3.5 w-3.5 stroke-[2.5]" />
                        רמז?
                      </button>
                    )}
                  </div>

                  {/* Card Main text */}
                  <div className="my-3 min-h-[50px] flex items-center">
                    {!isFlipped ? (
                      <p className="text-sm font-black leading-relaxed">
                        {card.front}
                      </p>
                    ) : (
                      <div className="text-xs leading-relaxed font-bold">
                        <strong className="text-[#FDCB6E] text-xs block mb-1">הסבר מדעי:</strong>
                        <p>{card.back}</p>
                      </div>
                    )}
                  </div>

                  {/* Render Hint if toggled */}
                  {hasHint && !isFlipped && card.hint && (
                    <div className="mt-2 text-xs bg-[#FFEAA7] border-2 border-[#2D3436] p-2.5 rounded-xl text-[#2D3436] font-bold animate-pulse">
                      💡 <strong>רמז קטן:</strong> {card.hint}
                    </div>
                  )}

                  {/* Card bottom flip indicator */}
                  <div className="text-left mt-2">
                    <span className="text-[9px] text-[#7F8C8D] font-black">
                      {isFlipped ? '🔄 לחצו לקריאת השאלה' : '🔄 לחצו לקריאת התשובה'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
