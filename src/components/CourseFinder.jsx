import { useMemo, useState } from 'react';
import { Compass, Info, RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const EXPERIENCE_OPTIONS = [
  'Never Driven Before',
  'Have Some Basic Experience',
  'Previously Learned Driving',
  'Want Additional Confidence',
];

const VEHICLE_OPTIONS = ['Manual', 'Automatic', 'Not Sure Yet'];

const GOAL_OPTIONS = [
  'Learn from the Beginning',
  'Refresh Existing Skills',
  'Improve Parking Confidence',
  'Explore City Driving',
  'Prepare for an Assessment',
];

function getCourseRecommendation(experience, vehicle, goal) {
  if (goal === 'Improve Parking Confidence') {
    return {
      primary: 'Parking and Manoeuvring Familiarisation',
      secondary:
        vehicle === 'Automatic'
          ? 'Automatic Car Driving Course'
          : 'Beginner Car Driving Course',
      rationale:
        'Focused low-speed spatial awareness, bay alignment and reversing concepts under supervision.',
    };
  }

  if (goal === 'Explore City Driving') {
    return {
      primary: 'City Driving Familiarisation',
      secondary: 'Road Safety and Defensive Driving Awareness',
      rationale:
        'Designed around urban junction observation, traffic spacing and sharing roads calmly with other users.',
    };
  }

  if (goal === 'Prepare for an Assessment') {
    return {
      primary: 'Driving Assessment Preparation',
      secondary:
        vehicle === 'Automatic'
          ? 'Automatic Car Driving Course'
          : vehicle === 'Manual'
          ? 'Manual Car Driving Course'
          : 'Beginner Car Driving Course',
      rationale:
        'Helps review general assessment expectations and identify areas that may benefit from additional supervised practice.',
    };
  }

  if (
    experience === 'Previously Learned Driving' ||
    goal === 'Refresh Existing Skills'
  ) {
    return {
      primary: 'Refresher Driving Course',
      secondary:
        vehicle === 'Automatic'
          ? 'Automatic Car Driving Course'
          : 'Parking and Manoeuvring Familiarisation',
      rationale:
        'Structured around reviewing vehicle controls, observation habits and rebuilding familiarity after a break.',
    };
  }

  if (experience === 'Want Additional Confidence') {
    return {
      primary: 'Personalised Driving Lessons',
      secondary:
        vehicle === 'Automatic'
          ? 'Automatic Car Driving Course'
          : 'Refresher Driving Course',
      rationale:
        'Flexible pacing centred on calm instruction, individual feedback and specific areas needing extra comfort.',
    };
  }

  if (vehicle === 'Automatic') {
    return {
      primary: 'Automatic Car Driving Course',
      secondary: 'Beginner Car Driving Course',
      rationale:
        'Introduces automatic gear selection, dashboard awareness and supervised road observation.',
    };
  }

  if (experience === 'Never Driven Before' && vehicle === 'Manual') {
    return {
      primary: 'Beginner Manual Driving Course (Beginner + Manual Concept)',
      secondary: 'Complete Beginner Course (20 Days Demo)',
      rationale:
        'Combines step-by-step beginner cabin orientation with supervised manual gear and clutch coordination concepts.',
    };
  }

  return {
    primary: 'Beginner Car Driving Course',
    secondary:
      vehicle === 'Manual'
        ? 'Manual Car Driving Course'
        : 'Personalised Driving Lessons',
    rationale:
      'A supportive foundation starting with vehicle orientation, basic controls and unhurried supervised familiarity.',
  };
}

export default function CourseFinder() {
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [vehicle, setVehicle] = useState(VEHICLE_OPTIONS[0]);
  const [goal, setGoal] = useState(GOAL_OPTIONS[0]);

  const suggestion = useMemo(
    () => getCourseRecommendation(experience, vehicle, goal),
    [experience, vehicle, goal]
  );

  const resetSelections = () => {
    setExperience(EXPERIENCE_OPTIONS[0]);
    setVehicle(VEHICLE_OPTIONS[0]);
    setGoal(GOAL_OPTIONS[0]);
  };

  return (
    <div
      data-aos="fade-up"
      className="bg-white rounded-2xl border border-[#DCE3ED] shadow-sm overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-7">
          <div>
            <span className="font-tech text-xs font-semibold uppercase tracking-wider text-[#2246A3]">
              1. Current Experience
            </span>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {EXPERIENCE_OPTIONS.map((option) => {
                const active = experience === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setExperience(option)}
                    aria-pressed={active}
                    className={`text-left px-4 py-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#2246A3] text-white border-[#2246A3] shadow-sm'
                        : 'bg-[#FAFBFD] text-[#202B3A] border-[#DCE3ED] hover:border-[#2246A3]/50 hover:bg-[#EAF0FB]/50'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="font-tech text-xs font-semibold uppercase tracking-wider text-[#2246A3]">
              2. Preferred Vehicle Type
            </span>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {VEHICLE_OPTIONS.map((option) => {
                const active = vehicle === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setVehicle(option)}
                    aria-pressed={active}
                    className={`text-center px-4 py-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#2246A3] text-white border-[#2246A3] shadow-sm'
                        : 'bg-[#FAFBFD] text-[#202B3A] border-[#DCE3ED] hover:border-[#2246A3]/50 hover:bg-[#EAF0FB]/50'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="font-tech text-xs font-semibold uppercase tracking-wider text-[#2246A3]">
              3. Learning Goal
            </span>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {GOAL_OPTIONS.map((option) => {
                const active = goal === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setGoal(option)}
                    aria-pressed={active}
                    className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#2246A3] text-white border-[#2246A3] shadow-sm'
                        : 'bg-[#FAFBFD] text-[#202B3A] border-[#DCE3ED] hover:border-[#2246A3]/50 hover:bg-[#EAF0FB]/50'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={resetSelections}
              className="inline-flex items-center gap-2 text-xs font-tech font-semibold text-[#647184] hover:text-[#2246A3] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset demonstration preferences</span>
            </button>
          </div>
        </div>

        {/* Suggestion Result Column */}
        <div className="lg:col-span-5 bg-[#1A2941] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F4C542] font-tech text-xs font-semibold">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Illustrative Programme Suggestion</span>
            </div>

            <div className="mt-5">
              <p className="text-xs font-tech uppercase tracking-wider text-slate-300">
                Suggested Primary Concept
              </p>
              <h3 className="mt-1.5 font-heading font-bold text-2xl text-white leading-snug">
                {suggestion.primary}
              </h3>
              <p className="mt-3 text-sm text-slate-200 leading-relaxed">
                {suggestion.rationale}
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-white/10 border border-white/10 p-4 space-y-2">
              <p className="text-xs font-tech uppercase tracking-wider text-[#F4C542]">
                Selected Preferences
              </p>
              <ul className="text-sm text-slate-100 space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#28956E] shrink-0" aria-hidden="true" />
                  <span>{experience}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#28956E] shrink-0" aria-hidden="true" />
                  <span>Vehicle preference: {vehicle}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#28956E] shrink-0" aria-hidden="true" />
                  <span>Goal: {goal}</span>
                </li>
              </ul>
              <p className="pt-2 border-t border-white/10 text-xs text-slate-300">
                Complementary option: <strong className="text-white">{suggestion.secondary}</strong>
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <a
              href="#courses"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F4C542] text-[#1A2941] font-heading font-bold text-sm hover:bg-[#e5b838] transition-colors"
            >
              <span>Browse Matching Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <div className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
              <Info className="w-4 h-4 text-[#F4C542] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{BRAND_CONFIG.notices.finderDisclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
