/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Leaf, Sprout, Wind, Eye, Info, CheckCircle2, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';
import { LIFE_CYCLE_STAGES, SEED_PARTS } from '../data';
import { PlantStage, SeedPart } from '../types';

export default function PlantsSection() {
  // Navigation tabs inside plants section
  const [activeSubTab, setActiveSubTab] = useState<'parts' | 'seed' | 'lifecycle'>('parts');

  // Plant parts state explorer
  const [selectedPart, setSelectedPart] = useState<string>('root');

  // Seed parts state explorer
  const [selectedSeedPart, setSelectedSeedPart] = useState<string>('embryo');

  // Interactive Life Cycle Game state
  const [userStages, setUserStages] = useState<PlantStage[]>(
    // Start with a shuffled order
    [...LIFE_CYCLE_STAGES].sort(() => Math.random() - 0.5)
  );
  const [sortChecked, setSortChecked] = useState<boolean>(false);
  const [sortIsCorrect, setSortIsCorrect] = useState<boolean>(false);

  // Plant parts documentation
  const PLANT_PARTS = [
    {
      id: 'root',
      name: 'השורש 🪵',
      location: 'מתחת לאדמה',
      role: 'יציבות וספיגה',
      description: 'השורש הוא הבסיס שלנו! הוא אוחז ומייצב את הצמח חזק מאוד בקרקע כדי שלא ייפול בגלל רוחות חזקות, ובמקביל הוא סופג מהמקום מים ומלחים חשובים להזנת הצמח.',
      fact: 'שורשים מסוימים יכולים להגיע לעומק של עשרות מטרים באדמה כדי למצוא מים יקרי ערך!'
    },
    {
      id: 'stem',
      name: 'הגבעול 🌿',
      location: 'מעל לאדמה',
      role: 'צינורות הובלה ויציבות',
      description: 'הגבעול מחזיק את העלים והפרחים זקופים כלפי מעלה אל כיוון השמש. הוא משמש כמערכת צינורות שמזרימה את המים והמלחים שהשורש ספג ומחלק אותם לכל חלקי הצמח.',
      fact: 'הגבעול הוא כמו כביש מהיר דו-סטרי - מים עולים למעלה ואוכל יורד למטה!'
    },
    {
      id: 'leaves',
      name: 'העלים 🍃',
      location: 'על גבי הגבעול',
      role: 'מפעל המזון (פוטוסינתזה)',
      description: 'העלים הירוקים הם ה"טבחים" של הצמח. הם קולטים את אור השמש ואוויר, ובעזרתם הם מייצרים את המזון של הצמח בתהליך מדהים הנקרא פוטוסינתזה.',
      fact: 'הצבע הירוק המרהיב של העלים מגיע מחומר מיוחד בשם כלורופיל שקולט את השמש!'
    },
    {
      id: 'flower',
      name: 'הפרח 🌸',
      location: 'בראש הגבעול',
      role: 'איבר הרבייה ויצירת זרעים',
      description: 'הפרח המתוחכם אחראי על יצירת דור ההמשך! התפקיד שלו הוא למשוך חרקים מקסימים (כמו דבורים ופרפרים) באמצעות צבעיו וריחותיו, ובעזרתם ליצור פירות וזרעים חדשים.',
      fact: 'דבורים קוראות את עיצובי הפרח באמצעות ראייה אולטרה-סגולה שמובילה אותן ישר לצוף!'
    }
  ];

  // Helper code to move item in Lifecycle Game
  const moveStage = (index: number, direction: 'up' | 'down') => {
    const newStages = [...userStages];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex >= 0 && targetIndex < newStages.length) {
      // Swap
      const temp = newStages[index];
      newStages[index] = newStages[targetIndex];
      newStages[targetIndex] = temp;
      setUserStages(newStages);
      setSortChecked(false);
    }
  };

  // Check lifecycle order
  const checkLifecycleOrder = () => {
    let correct = true;
    userStages.forEach((stage, idx) => {
      if (stage.correctOrder !== idx + 1) {
        correct = false;
      }
    });
    setSortIsCorrect(correct);
    setSortChecked(true);
  };

  // Reset lifecycle game
  const resetLifecycleGame = () => {
    setUserStages([...LIFE_CYCLE_STAGES].sort(() => Math.random() - 0.5));
    setSortChecked(false);
    setSortIsCorrect(false);
  };

  return (
    <div className="space-y-8 fade-in">
      {/* Header Banner - Symmetrical Neo-brutalist banner */}
      <div className="bg-[#55E6C1] rounded-3xl p-6 md:p-8 text-[#2D3436] border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 opacity-15 text-9xl font-black">🌱</div>
        <div className="relative z-10 max-w-2xl text-right">
          <span className="bg-white text-[#2D3436] border-2 border-[#2D3436] text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block">
            חלק ב' בספר הלימוד (עמ' 102-117)
          </span>
          <h2 className="text-2xl md:text-4xl font-black mt-4 mb-2 flex items-center gap-3">
            <Sprout className="h-8 w-8 text-[#2D3436] shrink-0 stroke-[3] animate-pulse" />
            עולם הצמחים והזרעים
          </h2>
          <p className="text-xs md:text-sm text-[#2D3436] font-bold leading-relaxed">
            בואו נכיר את חלקי הצמח השונים, נפתח את הזרע ונראה מה מסתתר בתוכו, ונלמד על ההרפתקה הענקית של זרע שהופך לצמח פורח שמפיץ זרעים חדשים וממשיך את מעגל החיים!
          </p>
        </div>
      </div>

      {/* Internal Navigation Tabs inside plant section */}
      <div className="flex flex-col sm:flex-row border-4 border-[#2D3436] bg-white p-2 rounded-2xl shadow-[4px_4px_0px_0px_#2D3436] gap-2">
        <button
          onClick={() => setActiveSubTab('parts')}
          id="btn-subtab-parts"
          className={`flex-1 py-3 text-center text-xs md:text-sm font-black rounded-xl transition-all flex items-center justify-center gap-2 border-2 ${
            activeSubTab === 'parts' 
              ? 'bg-[#55E6C1] text-[#2D3436] border-[#2D3436] shadow-[2px_2px_0px_0px_#2D3436]' 
              : 'text-[#2D3436] border-transparent hover:bg-slate-50'
          }`}
        >
          🌲 חלקי הצמח ותפקידיהם
        </button>
        <button
          onClick={() => setActiveSubTab('seed')}
          id="btn-subtab-seed"
          className={`flex-1 py-3 text-center text-xs md:text-sm font-black rounded-xl transition-all flex items-center justify-center gap-2 border-2 ${
            activeSubTab === 'seed' 
              ? 'bg-[#FFEAA7] text-[#2D3436] border-[#2D3436] shadow-[2px_2px_0px_0px_#2D3436]' 
              : 'text-[#2D3436] border-transparent hover:bg-slate-50'
          }`}
        >
          🥜 מבנה הזרע הפנימי
        </button>
        <button
          onClick={() => {
            setActiveSubTab('lifecycle');
            resetLifecycleGame();
          }}
          id="btn-subtab-lifecycle"
          className={`flex-1 py-3 text-center text-xs md:text-sm font-black rounded-xl transition-all flex items-center justify-center gap-2 border-2 ${
            activeSubTab === 'lifecycle' 
              ? 'bg-[#74B9FF] text-[#2D3436] border-[#2D3436] shadow-[2px_2px_0px_0px_#2D3436]' 
              : 'text-[#2D3436] border-transparent hover:bg-slate-50'
          }`}
        >
          🔄 מחזור חיים ונביטה
        </button>
      </div>

      {/* SUB-TAB Content: Plant anatomy tree */}
      {activeSubTab === 'parts' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Interactive tree blueprint */}
          <div className="md:col-span-5 bg-white p-6 rounded-3xl border-4 border-[#2D3436] flex flex-col justify-between shadow-[6px_6px_0px_0px_#2D3436] min-h-[420px] text-right">
            <div>
              <h3 className="text-lg font-black text-[#2D3436] mb-1">חקרו את חלקי הצמח</h3>
              <p className="text-xs text-[#636E72] font-semibold">לחצו על חלקי המפתח בצמח כדי לראות מה תפקידו של כל חלק בממלכה!</p>
            </div>

            {/* Visual Plant representation with clickable hotspots */}
            <div className="relative py-8 flex flex-col items-center justify-center max-w-xs mx-auto flex-1 w-full mt-4">
              {/* Sky background inside box */}
              <div className="absolute inset-x-0 top-0 h-44 bg-[#E3FAF2] rounded-2xl border-2 border-[#2D3436] -z-10" />
              {/* Ground background inside box */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-[#FFEAA7] border-t-2 border-[#2D3436] rounded-2xl -z-10" />

              {/* The Flower Spot */}
              <button
                onClick={() => setSelectedPart('flower')}
                id="btn-hotspot-flower"
                className={`py-2 px-4 rounded-xl text-xs font-black transition-all border-2 shadow-[2px_2px_0px_0px_#2D3436] ${
                  selectedPart === 'flower' 
                    ? 'bg-[#FF7675] text-[#2D3436] ring-2 ring-[#2D3436]' 
                    : 'bg-white text-[#2D3436] border-[#2D3436] hover:bg-slate-50'
                } mb-6`}
              >
                🌸 הפרח (בראש)
              </button>

              {/* The Stem and Leaves */}
              <div className="relative w-1.5 flex flex-col items-center justify-center h-28 bg-[#55E6C1] border-x border-[#2D3436]">
                
                {/* Stem button (Left overlay) */}
                <button
                  onClick={() => setSelectedPart('stem')}
                  id="btn-hotspot-stem"
                  className={`absolute -left-16 py-2 px-4 rounded-xl text-xs font-black transition-all border-2 shadow-[2px_2px_0px_0px_#2D3436] ${
                    selectedPart === 'stem' 
                      ? 'bg-[#55E6C1] text-[#2D3436] ring-2 ring-[#2D3436]' 
                      : 'bg-white text-[#2D3436] border-[#2D3436] hover:bg-slate-50'
                  }`}
                >
                  🌿 הגבעול
                </button>

                {/* Leaf button (Right overlay) */}
                <button
                  onClick={() => setSelectedPart('leaves')}
                  id="btn-hotspot-leaves"
                  className={`absolute -right-16 py-2 px-4 rounded-xl text-xs font-black transition-all border-2 shadow-[2px_2px_0px_0px_#2D3436] ${
                    selectedPart === 'leaves' 
                      ? 'bg-[#55E6C1] text-[#2D3436] ring-2 ring-[#2D3436]' 
                      : 'bg-white text-[#2D3436] border-[#2D3436] hover:bg-slate-50'
                  }`}
                >
                  🍃 העלים
                </button>
              </div>

              {/* The Root */}
              <div className="flex flex-col items-center pt-5">
                <button
                  onClick={() => setSelectedPart('root')}
                  id="btn-hotspot-root"
                  className={`py-2 px-4 rounded-xl text-xs font-black transition-all border-2 shadow-[2px_2px_0px_0px_#2D3436] ${
                    selectedPart === 'root' 
                      ? 'bg-[#E17055] text-white ring-2 ring-[#2D3436]' 
                      : 'bg-white text-[#2D3436] border-[#2D3436] hover:bg-slate-50'
                  }`}
                >
                  🪵 השורש (בקרקע)
                </button>
              </div>
            </div>
          </div>

          {/* Plant part description card */}
          <div className="md:col-span-7 flex flex-col justify-between bg-white rounded-3xl p-6 md:p-8 border-4 border-[#2D3436] shadow-[6px_6px_0px_0px_#2D3436] relative overflow-hidden text-right">
            <div className="absolute top-0 left-0 bg-[#2D3436] text-white rounded-bl-2xl px-4 py-2 font-black text-xs flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5" />
              סיכום עמוד 102
            </div>

            {(() => {
              const part = PLANT_PARTS.find((p) => p.id === selectedPart)!;
              return (
                <div className="space-y-6 pt-4">
                  <div>
                    <h4 className="text-2xl font-black text-[#2D3436]">{part.name}</h4>
                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <span className="bg-[#FFEAA7] text-[#2D3436] border-2 border-[#2D3436] text-xs font-black px-3 py-1 rounded-lg">
                        <strong>מיקום:</strong> {part.location}
                      </span>
                      <span className="bg-[#E3FAF2] text-[#2D3436] border-2 border-[#2D3436] text-xs font-black px-3 py-1 rounded-lg">
                        <strong>תפקיד ראשי:</strong> {part.role}
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#F0F4F8] p-5 rounded-2xl border-2 border-[#2D3436] text-sm leading-relaxed text-[#2D3436] space-y-3 font-semibold shadow-inner">
                    <p>{part.description}</p>
                  </div>

                  <div className="bg-[#FFEAA7] border-4 border-[#2D3436] p-4 rounded-2xl flex items-start gap-4 shadow-[4px_4px_0px_0px_#2D3436]">
                    <span className="text-2xl bg-white border-2 border-[#2D3436] p-1 rounded-xl shrink-0">🧐</span>
                    <div>
                      <h5 className="text-xs font-black text-[#2D3436] uppercase tracking-wider">עובדת מדע מדהימה למבחן:</h5>
                      <p className="text-xs text-[#2D3436] mt-1 leading-normal font-bold">{part.fact}</p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* SUB-TAB Content: seed diagram layout */}
      {activeSubTab === 'seed' && (
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] space-y-8 text-right">
          
          <div className="max-w-2xl">
            <h3 className="text-xl font-black text-[#2D3436] flex items-center gap-2">
              <span className="p-1.5 bg-[#FFEAA7] border-2 border-[#2D3436] text-xl rounded-xl">🥜</span>
              בפנים קטן, בחוץ גדול: מה יש בתוך הזרע?
            </h3>
            <p className="text-xs md:text-sm text-[#636E72] font-bold mt-2">
              כל זרע בטבע (כמו שעועית, חומוס או אפונה) מכיל בדיוק 3 רכיבים חיוניים שומרים שמכינים אותו לצמיחה. לחצו על רכיבי הזרע!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual seed diagram schematic mapping */}
            <div className="lg:col-span-5 bg-[#FFEAA7]/10 rounded-3xl p-6 border-4 border-[#2D3436] flex flex-col items-center justify-center h-80 relative overflow-hidden shadow-inner">
              
              {/* Outer bean shell sketch */}
              <div className="w-56 h-36 bg-[#FFEAA7] rounded-[100px_40px_100px_40px] border-4 border-[#2D3436] relative flex items-center justify-center p-3 shadow-[4px_4px_0px_0px_#2D3436]">
                <span className="absolute top-2 right-12 text-[9px] bg-[#2D3436] text-white px-2.5 py-0.5 rounded-full font-black">קליפת הזרע (המעיל)</span>

                {/* Internal embryo baby seed */}
                <div className="absolute bottom-5 left-8 w-12 h-14 bg-[#55E6C1] text-[#2D3436] rounded-tr-[35px] rounded-bl-[35px] flex flex-col items-center justify-center border-4 border-[#2D3436] p-1 rotate-[20deg] animate-pulse">
                  <Sprout className="h-6 w-6 text-[#2D3436] stroke-[2.5]" />
                  <span className="text-[10px] font-black leading-tight">עובר</span>
                </div>

                {/* Internal food repository store */}
                <div className="w-28 h-20 bg-white rounded-xl border-2 border-[#2D3436] flex flex-col items-center justify-center p-2 text-center shadow-[2px_2px_0px_0px_#2D3436]">
                  <span className="text-[10px] font-black text-[#2D3436]">מלאי מזון 🍌</span>
                  <span className="text-[8px] text-[#636E72] font-bold">החלק הגדול ביותר</span>
                </div>
              </div>

              {/* Information Overlay label */}
              <span className="text-xs text-[#2D3436] font-black mt-6 text-center bg-white border-2 border-[#2D3436] px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#2D3436]">
                חתך מדע: זרע השעועית ותכולתו הפנימית
              </span>
            </div>

            {/* Exploration details */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {SEED_PARTS.map((part) => (
                  <button
                    key={part.id}
                    onClick={() => setSelectedSeedPart(part.id)}
                    id={`btn-seedpart-${part.id}`}
                    className={`py-3 px-3 rounded-xl text-center border-4 transition-all text-xs font-black shadow-[3px_3px_0px_0px_#2D3436] ${
                      selectedSeedPart === part.id 
                        ? 'bg-[#FFEAA7] border-[#2D3436] text-[#2D3436] hover:translate-y-[1px]' 
                        : 'bg-white border-[#2D3436] text-[#2D3436] hover:bg-slate-50'
                    }`}
                  >
                    <span>{part.name}</span>
                  </button>
                ))}
              </div>

              {(() => {
                const part = SEED_PARTS.find((p) => p.id === selectedSeedPart)!;
                return (
                  <div className="bg-[#FFEAA7]/10 rounded-2xl p-5 border-4 border-[#2D3436] space-y-4 shadow-[4px_4px_0px_0px_#2D3436]">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-black text-[#2D3436]">{part.name}</h4>
                        <span className="text-xs text-[#636E72] font-bold">רכיבי הזרע ע"פ דפי הסיכום</span>
                      </div>
                      <span className="bg-white border-2 border-[#2D3436] text-[#2D3436] px-3 py-1 rounded-full text-xs font-black shadow-[2px_2px_0px_0px_#2D3436]">
                        🧩 {part.analogy}
                      </span>
                    </div>

                    <div className="space-y-3 bg-white p-4 rounded-xl border-2 border-[#2D3436]">
                      <p className="text-xs md:text-sm text-[#2D3436] leading-relaxed font-bold">
                        <strong>מה התפקיד שלו?</strong> {part.description}
                      </p>
                      
                      <div className="text-xs text-[#2980B9] font-black bg-[#E3F2FD] px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-[#2980B9]/30">
                        <CheckCircle2 className="h-4 w-4 shrink-0 stroke-[2.5]" />
                        <span><strong>חובה לזכור למבחן:</strong> {part.role}</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB Content: Life cycle interactive sorter */}
      {activeSubTab === 'lifecycle' && (
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] space-y-8 text-right">
          
          <div className="max-w-2xl">
            <h3 className="text-xl font-black text-[#2D3436] flex items-center gap-2">
              <span className="bg-[#74B9FF] border-2 border-[#2D3436] p-1.5 rounded-xl text-xl">🔄</span>
              אתגר המדען הצעיר: סדר את שלבי חיי הצמח!
            </h3>
            <p className="text-xs md:text-sm text-[#636E72] font-semibold mt-2">
              השלבים שלמטה מופיעים בסדר מבולבל. השתמשו בחיצים שלצד כל שלב כדי למקם אותם בסדר הנכון (מ-1 עד 5), מהזרע באדמה ועד לצמח בוגר שמייצר זרעים חדשים ומפיץ אותם!
            </p>
          </div>

          {/* Life Cycle Stages List */}
          <div className="space-y-4">
            {userStages.map((stage, index) => {
              const isCorrectPosition = sortChecked && stage.correctOrder === index + 1;

              return (
                <div
                  key={stage.id}
                  id={`stage-card-${stage.id}`}
                  className={`p-4 rounded-2xl border-4 border-[#2D3436] flex items-center justify-between transition-all shadow-[3px_3px_0px_0px_#2D3436] ${
                    sortChecked
                      ? isCorrectPosition
                        ? 'bg-[#E3FAF2] text-[#2D3436]'
                        : 'bg-[#FF7675]/10 text-[#2D3436]'
                      : 'bg-[#F0F4F8] hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl bg-white p-2 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_0px_#2D3436] shrink-0">
                      {stage.illustration}
                    </span>
                    <div>
                      <h4 className="text-sm font-black flex flex-wrap items-center gap-2">
                        <span>{index + 1}. {stage.title}</span>
                        {sortChecked && (
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-md border ${
                            isCorrectPosition 
                              ? 'bg-[#55E6C1] border-[#2D3436]' 
                              : 'bg-[#FF7675] border-[#2D3436]'
                          }`}>
                            {isCorrectPosition ? '✓ נכון!' : `צריך להיות שלב ${stage.correctOrder}`}
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-[#636E72] mt-1 font-bold">{stage.description}</p>
                    </div>
                  </div>

                  {/* Swap Position arrows */}
                  <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => moveStage(index, 'up')}
                      id={`btn-moveup-${stage.id}`}
                      className="p-1 px-3 bg-white border-2 border-[#2D3436] hover:bg-[#F0F4F8] text-xs font-black rounded-lg shadow-[1px_1px_0px_0px_#2D3436] disabled:opacity-30 disabled:pointer-events-none"
                      disabled={index === 0}
                      title="העבר שלב אחד למעלה"
                    >
                      ▲
                    </button>
                    <button
                      onClick={() => moveStage(index, 'down')}
                      id={`btn-movedown-${stage.id}`}
                      className="p-1 px-3 bg-white border-2 border-[#2D3436] hover:bg-[#F0F4F8] text-xs font-black rounded-lg shadow-[1px_1px_0px_0px_#2D3436] disabled:opacity-30 disabled:pointer-events-none"
                      disabled={index === userStages.length - 1}
                      title="העבר שלב אחד למטה"
                    >
                      ▼
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lifecycle Game state trigger */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-4 border-[#2D3436]">
            <div className="flex gap-3">
              <button
                onClick={checkLifecycleOrder}
                id="btn-check-lifecycle"
                className="bg-[#55E6C1] hover:bg-[#2ecc71] text-[#2D3436] font-black text-xs px-5 py-3 rounded-xl flex items-center gap-1.5 shadow-[3px_3px_0px_0px_#2D3436] border-2 border-[#2D3436] transition-all hover:translate-y-[-1px] active:translate-y-[1px]"
              >
                <Sparkles className="h-4 w-4 stroke-[2.5]" />
                בדיקת סדר השלבים
              </button>
              <button
                onClick={resetLifecycleGame}
                id="btn-reset-lifecycle"
                className="bg-white border-2 border-[#2D3436] hover:bg-slate-50 text-[#2D3436] font-black text-xs px-4 py-3 rounded-xl flex items-center gap-1.5 shadow-[3px_3px_0px_0px_#2D3436] transition-all hover:translate-y-[-1px] active:translate-y-[1px]"
              >
                <RefreshCw className="h-4 w-4 stroke-[2.5]" />
                ערבב מחדש
              </button>
            </div>

            {/* Explanatory states */}
            {sortChecked && (
              <div className="flex items-center gap-2">
                {sortIsCorrect ? (
                  <div className="bg-[#E3FAF2] border-2 border-[#2D3436] p-3 rounded-xl flex items-center gap-2 text-[#2D3436] text-xs font-black shadow-[3px_3px_0px_0px_#2D3436]">
                    <Sparkles className="h-4 w-4 text-emerald-600 animate-spin" />
                    <span>כל הכבוד! סדר שלבי מחזור החיים מושלם ומדעי! (זרע ← נביטה ← צמח ← פרח ← פרי עם זרעים)</span>
                  </div>
                ) : (
                  <div className="bg-[#FF7675]/25 border-2 border-[#2D3436] p-3 rounded-xl flex items-center gap-2 text-[#2D3436] text-xs font-black shadow-[3px_3px_0px_0px_#2D3436]">
                    <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />
                    <span>חלק מהשלבים לא במקומם! השתמשו בחיצים למעלה/למטה כדי לתקן אותם.</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Plant expansion card for seed dispersion */}
          <div className="bg-[#F0F4F8] p-6 rounded-3xl border-4 border-[#2D3436] space-y-4 shadow-[6px_6px_0px_0px_#2D3436]">
            <h4 className="text-sm font-black text-[#2D3436] flex items-center gap-1.5">
              <Wind className="h-4 w-4 text-[#2D3436] animate-pulse stroke-[3]" />
              הדעתם? הרפתקת הפצת הזרעים (עמ' 117)
            </h4>
            <p className="text-xs text-[#2D3436] leading-relaxed font-bold">
              כדי שזרעים חדשים לא יצטופפו באדמה בדיוק מתחת לצמח האם (מה שיפריע להם לקבל מספיק מים ואור שמש), הטבע פיתח שיטות הפצה מתוחכמות למרחק רב:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_0px_#2D3436] text-center space-y-2">
                <span className="text-3xl">🌬️</span>
                <h5 className="text-xs font-black text-[#2D3436]">הפצה ברוח</h5>
                <p className="text-[10px] text-[#636E72] font-bold">זרעים קלים מאוד או עם שערות רכות, כמו זרעי ה**סביון**, שעפים למרחק ברוח חזקה!</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_0px_#2D3436] text-center space-y-2">
                <span className="text-3xl">🐿️</span>
                <h5 className="text-xs font-black text-[#2D3436]">הפצה בבעלי חיים</h5>
                <p className="text-[10px] text-[#636E72] font-bold">בעלי חיים שאוכלים פירות טעימים ופולטים את הזרעים במקום אחר, או זרעים קוצניים שנדבקים לפרווה.</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border-2 border-[#2D3436] shadow-[3px_3px_0px_0px_#2D3436] text-center space-y-2">
                <span className="text-3xl">💧</span>
                <h5 className="text-xs font-black text-[#2D3436]">הפצה במים</h5>
                <p className="text-[10px] text-[#636E72] font-bold">זרעים בעלי קליפה אטומה שצפים בבטחה על פני נחלים, נהרות או מי גשמים ונודדים עימם למרחק.</p>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
