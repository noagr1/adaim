/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Award, CheckCircle2, XCircle, ChevronLeft, RotateCcw, Star, Sparkles, HelpCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data';
import Confetti from './Confetti';

export default function TriviaSection() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [gameFinished, setGameFinished] = useState<boolean>(false);
  const [studentName, setStudentName] = useState<string>('');
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [triggerConfetti, setTriggerConfetti] = useState<boolean>(false);

  const questions = QUIZ_QUESTIONS;
  const currentQuestion = questions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOpt === null || isAnswered) return;

    if (selectedOpt === currentQuestion.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setGameFinished(true);
      setTriggerConfetti(true);
      // Turn off confetti after 4.5 seconds to save resources
      setTimeout(() => {
        setTriggerConfetti(false);
      }, 4500);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setGameFinished(false);
    setTriggerConfetti(false);
  };

  if (!gameStarted) {
    return (
      <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-[#2D3436] mt-4 shadow-[8px_8px_0px_0px_#2D3436] text-center space-y-6 max-w-xl mx-auto fade-in">
        <span className="text-5xl animate-bounce block">🏆</span>
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-[#2D3436]">הטריוויה הגדולה של המדען הצעיר!</h3>
          <p className="text-xs md:text-sm text-[#636E72] font-semibold leading-relaxed">
            בואו נבדוק כמה למדתם על עולם החשמל ועל עולם הצמחים בעזרת שאלות הכנה אמיתיות למבחן. האם תצליחו לקבל ציון 100 ולקבל תעודת מומחה מצוין?
          </p>
        </div>

        {/* Kid Name input */}
        <div className="space-y-2 max-w-md mx-auto bg-[#F0F4F8] p-4 rounded-2xl border-2 border-[#2D3436]">
          <label className="text-xs font-black text-[#2D3436] block">זהו את עצמכם כדי לקבל תעודה בסיום:</label>
          <input
            type="text"
            placeholder="הקלידו את שמכם כאן..."
            value={studentName}
            maxLength={25}
            id="student-name-input"
            onChange={(e) => setStudentName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-4 border-[#2D3436] focus:outline-none text-center font-black text-sm bg-white"
          />
        </div>

        <button
          onClick={() => setGameStarted(true)}
          id="btn-start-trivia"
          disabled={!studentName.trim()}
          className={`w-full py-4 rounded-xl font-black text-sm border-4 border-[#2D3436] transition-all ${
            studentName.trim()
              ? 'bg-[#55E6C1] text-[#2D3436] shadow-[4px_4px_0px_0px_#2D3436] hover:translate-y-[-1px] active:translate-y-[1px]'
              : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed opacity-50'
          }`}
        >
          {studentName.trim() ? `מתחילים לשחק, ${studentName}! 🚀` : 'רשמו שם כדי להתחיל לשחק'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 fade-in relative text-right">
      <Confetti active={triggerConfetti} />

      {/* Progress header progress bars */}
      <div className="bg-white p-4 rounded-2xl border-4 border-[#2D3436] shadow-[4px_4px_0px_0px_#2D3436] flex flex-row-reverse items-center justify-between">
        <div className="flex items-center gap-1">
          <Star className="h-5 w-5 text-[#FFEAA7] fill-[#FFEAA7] animate-pulse stroke-[2]" />
          <span className="text-xs font-black text-[#2D3436]">
            ניקוד: <strong className="text-[#2D3436] text-sm underline">{score * 15}</strong> נקודות
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#2D3436] font-black">שאלה {currentIdx + 1} מתוך {questions.length}</span>
          <div className="w-24 bg-slate-100 h-3 rounded-full overflow-hidden border-2 border-[#2D3436]">
            <div 
              className="bg-[#FFEAA7] h-full transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Finished State Certificate layout */}
      {gameFinished ? (
        <div className="bg-[#FFEAA7]/10 p-8 rounded-3xl border-8 border-[#2D3436] shadow-[10px_10px_0px_0px_#2D3436] text-center space-y-6 fade-in relative overflow-hidden">
          {/* Decorative frame elements */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-8 border-l-8 border-[#2D3436]" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-8 border-r-8 border-[#2D3436]" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-8 border-l-8 border-[#2D3436]" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-8 border-r-8 border-[#2D3436]" />

          <div className="space-y-2">
            <Award className="h-16 w-16 text-[#FDCB6E] mx-auto animate-bounce stroke-[2.5]" />
            <h3 className="text-3xl font-black text-[#2D3436]">תעודת הצטיינות מדעית</h3>
            <p className="text-xs text-[#2D3436] uppercase tracking-wider font-bold">מוענקת בגאווה מרובה למומחה/ית הצעיר/ה</p>
          </div>

          <div className="py-2.5">
            <span className="text-3xl font-black text-[#2D3436] border-b-4 border-dashed border-[#2D3436] px-8 pb-1.5 inline-block">
              {studentName}
            </span>
          </div>

          <p className="text-xs md:text-sm text-[#2D3436] max-w-md mx-auto leading-relaxed font-bold">
            על השלמת ופתרון בהצלחה של האתגר הגדול במדעים לכיתה ג! עניתם נכון על <strong>{score} שאלות</strong> מתוך {questions.length}. קיבלתם את הציון המצוין:
          </p>

          {/* Grade display circle */}
          <div className="w-28 h-28 bg-white border-4 border-[#2D3436] rounded-full flex flex-col items-center justify-center mx-auto shadow-[4px_4px_0px_0px_#2D3436]">
            <span className="text-[10px] text-[#636E72] font-black leading-none">ציון סופי</span>
            <span className="text-3xl font-black text-[#2D3436]">{Math.round((score / questions.length) * 100)}</span>
          </div>

          {/* Parents guides summary */}
          <div className="bg-white p-4 rounded-2xl border-2 border-[#2D3436] max-w-md mx-auto text-center space-y-1.5 shadow-[2px_2px_0px_0px_#2D3436]">
            <span className="text-xs text-[#2D3436] font-black flex justify-center items-center gap-1">
              <Sparkles className="h-4 w-4 text-[#FDCB6E] fill-[#FDCB6E]" /> כל הכבוד מדען/נית נהדר/ת!
            </span>
            <p className="text-[11px] text-[#636E72] font-bold">
              למדתם מצוין את הדף! מומלץ לעבור גם על הפינה של "סימולטור המבחן" למעלה עם ההורים שלכם!
            </p>
          </div>

          <button
            onClick={handleRestartQuiz}
            id="btn-restart-trivia"
            className="bg-[#55E6C1] hover:bg-[#2ecc71] text-[#2D3436] font-black text-xs px-6 py-3 rounded-xl flex items-center gap-2 justify-center mx-auto shadow-[4px_4px_0px_0px_#2D3436] border-4 border-[#2D3436] transition-all hover:translate-y-[-1px] active:translate-y-[1px]"
          >
            <RotateCcw className="h-4 w-4 stroke-[2.5]" />
            רוצים לנסות פעם נוספת לקבל 100 מושלם?
          </button>
        </div>
      ) : (
        /* Active Question rendering */
        <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] space-y-6 fade-in">
          
          {/* Question text */}
          <div className="space-y-2">
            <span className="bg-[#FFEAA7] border-2 border-[#2D3436] text-[#2D3436] text-[10px] font-black px-3 py-1 rounded-full inline-block">
              פרק: {currentQuestion.category === 'electricity' ? '⚡ חשמל ומעגלים' : '🌱 עולם הצמחים'} (עפ"י הדפים)
            </span>
            <h4 className="text-lg font-black text-[#2D3436] leading-snug">
              {currentIdx + 1}. {currentQuestion.question}
            </h4>
          </div>

          {/* Options list */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt, oIdx) => {
              const isSelected = selectedOpt === oIdx;
              const isCorrectOpt = oIdx === currentQuestion.correctAnswerIndex;

              let btnStyle = 'border-[#2D3436] bg-white hover:bg-slate-50';
              if (isSelected) {
                btnStyle = 'border-[#2D3436] bg-[#FFEAA7] text-[#2D3436]';
              }
              if (isAnswered) {
                if (isCorrectOpt) {
                  btnStyle = 'border-[#2D3436] bg-[#55E6C1] text-[#2D3436] font-black';
                } else if (isSelected) {
                  btnStyle = 'border-[#2D3436] bg-[#FF7675] text-[#2D3436] font-black';
                } else {
                  btnStyle = 'border-[#2D3436]/20 bg-slate-50 text-slate-400 opacity-60';
                }
              }

              return (
                <button
                  key={oIdx}
                  onClick={() => handleSelectOption(oIdx)}
                  id={`btn-trivia-option-${oIdx}`}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-2xl text-right text-xs md:text-sm border-4 transition-all flex flex-row-reverse items-center gap-3 justify-between cursor-pointer shadow-[3px_3px_0px_0px_#2D3436] ${
                    !isAnswered ? 'hover:translate-y-[-1px] active:translate-y-[1px]' : ''
                  } ${btnStyle}`}
                >
                  <span className="leading-normal font-bold">{opt}</span>
                  <div className="shrink-0 flex items-center">
                    {isAnswered && isCorrectOpt && <CheckCircle2 className="h-5 w-5 text-emerald-600 stroke-[2.5]" />}
                    {isAnswered && isSelected && !isCorrectOpt && <XCircle className="h-5 w-5 text-rose-600 stroke-[2.5]" />}
                    {!isAnswered && (
                      <span className={`h-5 w-5 rounded-full border-2 border-[#2D3436] flex items-center justify-center text-[10px] ${
                        isSelected ? 'bg-[#FFEAA7]' : 'bg-white'
                      }`} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action button triggers */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t-4 border-[#2D3436]">
            <div>
              {!isAnswered ? (
                <button
                  onClick={handleSubmitAnswer}
                  id="btn-trivia-submit"
                  disabled={selectedOpt === null}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs border-4 transition-all ${
                    selectedOpt !== null
                      ? 'bg-[#FFEAA7] border-[#2D3436] text-[#2D3436] shadow-[3px_3px_0px_0px_#2D3436] hover:translate-y-[-1px] active:translate-y-[1px]'
                      : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-50'
                  }`}
                >
                  בדיקת תשובה! 🧪
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  id="btn-trivia-next"
                  className="w-full sm:w-auto bg-[#2D3436] border-4 border-[#2D3436] text-white font-black text-xs px-6 py-3 rounded-xl flex items-center gap-1.5 justify-center shadow-[3px_3px_0px_0px_#2D3436] transition-all hover:translate-y-[-1px] active:translate-y-[1px]"
                >
                  {currentIdx + 1 < questions.length ? 'לשאלה הבאה ➔' : 'סיום האתגר וקבלת תעודה 🏆'}
                </button>
              )}
            </div>

            {/* Answer feedback panel if answered */}
            {isAnswered && (
              <div className="bg-[#FFEAA7]/5 border-4 border-[#2D3436] rounded-2xl p-4 text-xs leading-normal font-bold max-w-sm shadow-[4px_4px_0px_0px_#2D3436]">
                <span className="font-black flex items-center gap-1 text-[#2D3436]">
                  {selectedOpt === currentQuestion.correctAnswerIndex ? (
                    <span className="text-emerald-700">🌟 תשובה נכונה! מעולה!</span>
                  ) : (
                    <span className="text-rose-700">💡 הסבר לתשובה הנכונה:</span>
                  )}
                </span>
                <p className="text-[#2D3436] mt-1.5 leading-snug">{currentQuestion.explanation}</p>
                {currentQuestion.pageReference && (
                  <span className="text-[10px] text-[#636E72] block mt-1 underline">עמוד בסיכום: {currentQuestion.pageReference}</span>
                )}
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
