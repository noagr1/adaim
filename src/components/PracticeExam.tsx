/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookOpen, Printer, Check, Eye, EyeOff, ShieldCheck, Heart } from 'lucide-react';

export default function PracticeExam() {
  const [showParentKey, setShowParentKey] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, string>>({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: ''
  });

  const handleTextChange = (key: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
  };

  const handlePrint = () => {
    window.print();
  };

  const examQuestions = [
    {
      id: 'q1',
      title: 'שאלה 1 (חשמל): הדלקת נורה במעגל',
      text: 'אמא רוצה לבנות מעגל חשמלי שידליק נורה. אילו 3 מרכיבים חובה שיהיו לפחות במעגל? כתבו את שלושתם.',
      placeholder: 'הקלידו את תשובתכם כאן...',
      parentSolution: 'סוללה (מקור האנרגיה שדוחף את החשמל), חוטי הולכה (בד"כ חוטי נחושת שקלים להעביר זרם), ונורה (או צרכן אחר שמראה לנו שיש זרם).',
      parentTip: 'הדגישו לילד/ה שסוללה היא הכרחית ושתפקידה כמו "משאבה" קטנה שמניעה את החשמל במסלול.'
    },
    {
      id: 'q2',
      title: 'שאלה 2 (חשמל): תכונות מוליכים ומבודדים במעגל',
      text: 'אם נחליף חלק מחוט הנחושת במעגל החשמלי בחוט מגומי, האם הנורה תידלק? הסבירו זאת לפי תכונות החומר.',
      placeholder: 'האם האור יידלק? למה?',
      parentSolution: 'לא, הנורה לא תידלק! נחושת היא חומר מוליך חשמל שמאפשר לזרם לעבור, אבל גומי הוא חומר מבודד שחוסם לחלוטין את מעבר זרם החשמל ומונע ממנו להגיע לנורה.',
      parentTip: 'עזרו לילד/ה לזכור שחוטי החשמל בבית עשויים נחושת בפנים (להעביר חשמל) ומצופים פלסטיק מבחוץ (להגן עלינו מהתחשמלות במגע שלנו!).'
    },
    {
      id: 'q3',
      title: 'שאלה 3 (צמחים - מבנה הזרע): אנרגיה מתחת לאדמה',
      text: 'הזרע נמצא עמוק באדמה החשוכה ועדיין אין לו עלים ירוקים. מאיפה הוא לוקח אנרגיה ואוכל כדי להצליח לצמוח ולנבוט בשלב הראשון?',
      placeholder: 'מאיפה יש לזרע אוכל בחושך באדמה?',
      parentSolution: 'העובר (צמח התינוק) אוכל ומשתמש במלאי המזון המאוחסן בתוך הזרע עצמו. בגלל שהוא עדיין מתחת לאדמה, הוא לא זקוק לאור שמש בשלב הראשון ומסתמך לגמרי על "צידה לדרך" זו.',
      parentTip: 'הסבירו לילד שהזרע הוא כמו תרמילאי הנושא איתו אוכל בקופסת אוכל - הוא לא צריך שמש עד שיפתח עלים ירוקים שיקלטו שמש ויכינו אוכל לבד.'
    },
    {
      id: 'q4',
      title: 'שאלה 4 (צמחים): שורשון וניצרון',
      text: 'מה ההבדל בין שורשון לבין ניצרון? לאיזה כיוון כל אחד מהם צומח ומה יתפתח ממנו בהמשך?',
      placeholder: 'כתבו על כיווני הצמיחה והתפקידים...',
      parentSolution: 'השורשון יוצא ראשון וצומח כלפי מטה אל פנים האדמה ויתפתח לשורש. הניצרון צומח כלפי מעלה לכיוון פני השטח החוצה אל האור וממנו יתפתחו הגבעול, העלים והפרחים.',
      parentTip: 'השתמשו באנלוגיית השמות: שורש-ון מזכיר שורש קטן (יורד למטה באדמה), וניצן-רון מזכיר ניצן או ענף קטן שעולה למעלה לכיוון השמש.'
    },
    {
      id: 'q5',
      title: 'שאלה 5 (צמחים): תנאי הנביטה במקרר',
      text: 'גנן שתל זרע באדמה והשקה אותו בהרבה מים, אך שם את העציץ בתוך קופסת קרטון סגורה וחשוכה לחלוטין בתוך מקרר קפוא. האם הזרע ינבוט? הסבירו מדוע.',
      placeholder: 'הסבירו אילו תנאים יש ואילו תנאים חסרים לזרע...',
      parentSolution: 'הזרע לא ינבוט! למרות שיש לו מים, בתוך המקרר קר מדי ובתוך הקופסה הסגורה קשה לקבל אוויר נקי. זרע זקוק למים, אוויר וטמפרטורה (חום) מתאימה כדי לנבוט. (נכון שחשוך שם, אבל חושך לא מפריע לנביטה עצמה מתחת לאדמה).',
      parentTip: 'זהו מוקש נפוץ במבחנים: ילדים חושבים שצריך אור לנביטה. הדגישו שבתוך האדמה חשוך מאד ממילא, ולכן חוסר האור במקרר אינו הבעיה - הבעיה היא הקור הקיצוני וחוסר האוויר.'
    }
  ];

  return (
    <div className="space-y-8 fade-in" id="print-exam-area">
      {/* Header Panel */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] flex flex-col md:flex-row md:items-center md:justify-between gap-6 print:hidden text-right">
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-[#2D3436] flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-[#2D3436]" />
            מבחן תרגול מקיף וכתיבת תשובות
          </h2>
          <p className="text-xs text-[#636E72] font-semibold max-w-xl">
            קחו עיפרון (או הקלידו כאן) ופתרו את השאלות המרכזיות מהחומר למבחן. תוכלו גם להדפיס את הדף כדי לפתור בכתב יד אמיתי בדיוק כמו במבחן האמיתי!
          </p>
        </div>

        <button
          onClick={handlePrint}
          id="btn-print-exam"
          className="bg-[#FFEAA7] hover:bg-[#FDCB6E] text-[#2D3436] border-4 border-[#2D3436] font-black text-xs px-5 py-3 rounded-xl flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#2D3436] transition-all hover:translate-y-[-1px] active:translate-y-[1px] text-center"
        >
          <Printer className="h-4 w-4" />
          הדפיסו את המבחן החוצה 🖨️
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Exam sheets layout */}
        <div className="lg:col-span-8 bg-white p-6 md:p-8 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] space-y-8 print:p-0 print:border-none print:shadow-none text-right">
          <div className="border-b-4 border-[#2D3436] pb-4 text-center space-y-2">
            <span className="text-[10px] text-[#636E72] font-black uppercase tracking-wide print:hidden">דף עבודה אישי להכנה מדעים כיתה ג'</span>
            <h3 className="text-xl font-black text-[#2D3436]">מבחן תרגול במדעים וטכנולוגיה - כיתה ג׳</h3>
            <div className="flex justify-center gap-6 text-xs text-[#2D3436] pt-1 font-bold select-none">
              <span>שם התלמיד/ה: __________________</span>
              <span>תאריך: __________________</span>
            </div>
          </div>

          <div className="space-y-8">
            {examQuestions.map((q, idx) => (
              <div key={q.id} className="space-y-3 pb-6 border-b-4 border-dashed border-[#2D3436]/10 last:border-b-0">
                <h4 className="text-sm font-black text-[#2D3436]">
                  {idx + 1}. {q.title}
                </h4>
                <p className="text-xs md:text-sm text-[#2D3436] leading-relaxed font-bold bg-[#F0F4F8] p-3 rounded-2xl border-2 border-[#2D3436]">
                  {q.text}
                </p>
                
                {/* Print Line grids (or desktop input) */}
                <div className="relative">
                  <textarea
                    placeholder={q.placeholder}
                    value={answers[q.id]}
                    onChange={(e) => handleTextChange(q.id, e.target.value)}
                    rows={3}
                    id={`exam-input-${q.id}`}
                    className="w-full p-3 rounded-xl border-4 border-[#2D3436] focus:outline-none text-xs md:text-sm font-bold leading-relaxed bg-white shadow-inner focus:ring-0 focus:border-[#2D3436] print:hidden"
                  />
                  
                  {/* Decorative print lines shown only on paper prints */}
                  <div className="hidden print:block space-y-4 pt-2">
                    <div className="border-b border-slate-400 h-1.5" />
                    <div className="border-b border-slate-400 h-1.5" />
                    <div className="border-b border-slate-400 h-1.5" />
                  </div>
                </div>

                {/* Show Parent Solution right under question if toggled */}
                {showParentKey && (
                  <div className="bg-[#FFEAA7]/10 border-4 border-[#2D3436] p-4 rounded-2xl text-xs space-y-2 my-2 shadow-[3px_3px_0px_0px_#2D3436] print:hidden animate-fade-in text-right">
                    <span className="font-black text-[#2D3436] flex items-center gap-1">
                      <ShieldCheck className="h-4 w-4 text-[#2D3436]" /> תשובה רשמית מומלצת להורה:
                    </span>
                    <p className="text-[#2D3436] font-bold leading-relaxed">{q.parentSolution}</p>
                    
                    <div className="pt-2 border-t-2 border-[#2D3436]/10 flex items-start gap-1.5">
                      <Heart className="h-4 w-4 text-[#FF7675] shrink-0 mt-0.5" />
                      <p className="text-[11px] text-[#2D3436] font-semibold italic"><strong>טיפ להסבר:</strong> {q.parentTip}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center pt-4 border-t-4 border-[#2D3436] text-xs text-[#2D3436] font-black select-none">
            ~ בהצלחה רבה במבחן מדעים וטכנולוגיה! אתם הולכים להצליח בגדול ~
          </div>
        </div>

        {/* Parent Helper panel */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border-4 border-[#2D3436] shadow-[8px_8px_0px_0px_#2D3436] space-y-6 print:hidden text-right">
          <div className="space-y-2">
            <span className="bg-[#74B9FF] text-[#2D3436] border-2 border-[#2D3436] text-[10px] font-black px-2.5 py-1 rounded-lg">
              מיוחד להורים ומחנכים
            </span>
            <h3 className="text-lg font-black text-[#2D3436] flex items-center gap-1.5">
              <span>👨‍👩‍👧‍👦</span>
              פינת ההורים והמכוונים
            </h3>
            <p className="text-xs text-[#636E72] leading-relaxed font-semibold">
              כאן תוכלו לצפות בתשובות המלאות כפי שהן מופיעות בדפי הסיכום של בית הספר, לצד עצות כיצד לבדוק את התשובות ולכוון את ילדיכם להצלחה!
            </p>
          </div>

          <button
            onClick={() => setShowParentKey(!showParentKey)}
            id="btn-toggle-parentkey"
            className={`w-full py-3 px-4 rounded-xl text-xs font-black border-4 border-[#2D3436] transition-all flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#2D3436] hover:translate-y-[-1px] active:translate-y-[1px] ${
              showParentKey 
                ? 'bg-[#FF7675] text-[#2D3436]' 
                : 'bg-[#55E6C1] text-[#2D3436]'
            }`}
          >
            {showParentKey ? (
              <>
                <EyeOff className="h-4 w-4 stroke-[2.5]" />
                הסתירו את התשובות להורים
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 stroke-[2.5]" />
                הציגו את מדריך הפתרונות המלא
              </>
            )}
          </button>

          <div className="bg-[#FFEAA7]/10 p-5 rounded-2xl border-4 border-[#2D3436] text-xs leading-relaxed text-[#2D3436] space-y-3 font-semibold shadow-inner">
            <h4 className="font-black text-[#2D3436] flex items-center gap-1 border-b-2 border-[#2D3436] pb-1.5">
              🎯 איך לתרגל הכנה יעילה?
            </h4>
            <ul className="space-y-2 pr-3 list-disc">
              <li>עודדו את הילד/ה לנסח את הדברים **במילים שלהם** תחילה, ואל תתקנו ניסוח מושלם מיד.</li>
              <li>במעגלים חשמליים, התמקדו בחיבור של **שלושת הרכיבים** בלבד: סוללה, חוט וצרכן.</li>
              <li>בזרעים, ודאו שהם מבחינים בין **נביטה** (לא צריכה אור) לבין **שלב הצמח הבוגר שמעל האדמה** (שחייב אור!).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
