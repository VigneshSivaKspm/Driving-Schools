import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, HelpCircle } from 'lucide-react';
import { ROAD_SIGN_QUIZ } from '../data/roadSigns';
import { RoadSignGraphic } from './RoadSignCard';

export default function RoadSignQuiz() {
  const [answers, setAnswers] = useState({});

  const selectAnswer = (questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const resetQuiz = () => {
    setAnswers({});
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div
      data-aos="fade-up"
      className="bg-white rounded-2xl border border-[#DCE3ED] p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DCE3ED]">
        <div>
          <span className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold uppercase tracking-wider text-[#2246A3]">
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>Educational Activity (Non-Official)</span>
          </span>
          <h3 className="mt-1 font-heading font-bold text-xl sm:text-2xl text-[#1A2941]">
            Quick Road Sign Recognition Check
          </h3>
          <p className="mt-1 text-sm text-[#647184]">
            A static educational quiz to practise recognising common signs. Not an official learner&apos;s licence examination or competency assessment.
          </p>
        </div>

        <button
          type="button"
          onClick={resetQuiz}
          disabled={answeredCount === 0}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#DCE3ED] text-xs font-tech font-semibold text-[#1A2941] hover:bg-[#EAF0FB] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Answers</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ROAD_SIGN_QUIZ.map((item, qIdx) => {
          const selected = answers[item.id];
          const hasAnswered = selected !== undefined;
          const isCorrect = selected === item.correctIndex;

          return (
            <fieldset
              key={item.id}
              className="rounded-2xl border border-[#DCE3ED] bg-[#FAFBFD] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl bg-white border border-[#DCE3ED] p-1.5 shrink-0 flex items-center justify-center">
                    <RoadSignGraphic shapeType={item.signShapeType} className="w-12 h-12" />
                  </div>
                  <div>
                    <span className="font-tech text-xs font-semibold text-[#2246A3]">
                      Question {qIdx + 1} of {ROAD_SIGN_QUIZ.length}
                    </span>
                    <legend className="mt-1 font-heading font-bold text-base text-[#1A2941] leading-snug">
                      {item.question}
                    </legend>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {item.options.map((opt, oIdx) => {
                    const isPicked = selected === oIdx;
                    const isRightOption = oIdx === item.correctIndex;
                    let optionStyle =
                      'bg-white border-[#DCE3ED] text-[#202B3A] hover:border-[#2246A3]/50';

                    if (hasAnswered) {
                      if (isRightOption) {
                        optionStyle = 'bg-[#28956E]/10 border-[#28956E] text-[#1A2941]';
                      } else if (isPicked && !isRightOption) {
                        optionStyle = 'bg-red-50 border-red-400 text-[#1A2941]';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => selectAnswer(item.id, oIdx)}
                        aria-pressed={isPicked}
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-3 ${optionStyle}`}
                      >
                        <span>{opt}</span>
                        {hasAnswered && isRightOption && (
                          <CheckCircle2 className="w-4 h-4 text-[#28956E] shrink-0" aria-hidden="true" />
                        )}
                        {hasAnswered && isPicked && !isRightOption && (
                          <XCircle className="w-4 h-4 text-red-500 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {hasAnswered && (
                <div
                  role="status"
                  className={`rounded-xl px-4 py-3 text-xs sm:text-sm leading-relaxed border ${
                    isCorrect
                      ? 'bg-[#28956E]/10 border-[#28956E]/30 text-[#1A2941]'
                      : 'bg-[#FFF5D6] border-[#F4C542]/60 text-[#1A2941]'
                  }`}
                >
                  <strong className="font-heading">
                    {isCorrect ? 'Correct: ' : 'Educational Note: '}
                  </strong>
                  {item.explanation}
                </div>
              )}
            </fieldset>
          );
        })}
      </div>
    </div>
  );
}
