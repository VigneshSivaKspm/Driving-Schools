import { useState } from 'react';
import { Clock, Calendar, Info, Check } from 'lucide-react';
import { SESSION_WINDOWS, SCHEDULE_PREFERENCES } from '../data/schedules';
import { BRAND_CONFIG } from '../config/brand';

export default function ScheduleDisplay() {
  const [selectedWindow, setSelectedWindow] = useState(SESSION_WINDOWS[0].id);
  const [selectedPreference, setSelectedPreference] = useState(SCHEDULE_PREFERENCES[0].id);

  const activeWindow = SESSION_WINDOWS.find((w) => w.id === selectedWindow);
  const activePreference = SCHEDULE_PREFERENCES.find((p) => p.id === selectedPreference);

  return (
    <div data-aos="fade-up" className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Session Windows Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm">
          <div className="px-6 py-4 bg-[#FAFBFD] border-b border-[#DCE3ED] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#2246A3]" aria-hidden="true" />
              <h3 className="font-heading font-bold text-lg text-[#1A2941]">
                Illustrative Session Windows
              </h3>
            </div>
            <span className="font-tech text-xs text-[#647184]">Static Demo</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DCE3ED] bg-[#EAF0FB]/60 text-xs font-tech uppercase tracking-wider text-[#1A2941]">
                  <th scope="col" className="py-3 px-6 font-semibold">
                    Session Category
                  </th>
                  <th scope="col" className="py-3 px-6 font-semibold">
                    Example Time Window
                  </th>
                  <th scope="col" className="py-3 px-6 font-semibold">
                    Select Preview
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE3ED] text-sm">
                {SESSION_WINDOWS.map((slot) => {
                  const active = slot.id === selectedWindow;
                  return (
                    <tr
                      key={slot.id}
                      className={active ? 'bg-[#EAF0FB]/45' : 'hover:bg-[#FAFBFD]'}
                    >
                      <th scope="row" className="py-4 px-6 font-heading font-bold text-[#1A2941]">
                        {slot.category}
                      </th>
                      <td className="py-4 px-6 font-tech font-medium text-[#2246A3] whitespace-nowrap">
                        {slot.window}
                      </td>
                      <td className="py-4 px-6">
                        <button
                          type="button"
                          onClick={() => setSelectedWindow(slot.id)}
                          aria-pressed={active}
                          className={`px-3.5 py-1.5 rounded-lg font-tech text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#2246A3] text-white'
                              : 'bg-[#FAFBFD] border border-[#DCE3ED] text-[#202B3A] hover:border-[#2246A3]'
                          }`}
                        >
                          {active ? 'Selected' : 'Preview'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {activeWindow && (
            <div className="px-6 py-4 bg-[#FAFBFD] border-t border-[#DCE3ED] text-sm text-[#647184]">
              <strong className="text-[#1A2941] font-heading">
                {activeWindow.category} ({activeWindow.window}):
              </strong>{' '}
              {activeWindow.atmosphere}
            </div>
          )}
        </div>

        {/* Learning Preferences Selector */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DCE3ED] p-6 shadow-sm flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-[#2246A3]" aria-hidden="true" />
              <h3 className="font-heading font-bold text-lg text-[#1A2941]">
                Learning Preferences
              </h3>
            </div>
            <div className="space-y-2.5">
              {SCHEDULE_PREFERENCES.map((pref) => {
                const active = pref.id === selectedPreference;
                return (
                  <button
                    key={pref.id}
                    type="button"
                    onClick={() => setSelectedPreference(pref.id)}
                    aria-pressed={active}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      active
                        ? 'bg-[#EAF0FB] border-[#2246A3] text-[#1A2941]'
                        : 'bg-[#FAFBFD] border-[#DCE3ED] text-[#202B3A] hover:border-[#2246A3]/40'
                    }`}
                  >
                    <div>
                      <span className="block font-heading font-semibold text-sm">
                        {pref.label}
                      </span>
                      <span className="block text-xs text-[#647184] mt-0.5">{pref.note}</span>
                    </div>
                    {active && (
                      <Check className="w-4 h-4 text-[#2246A3] shrink-0 mt-1" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-[#1A2941] text-white p-4 text-xs sm:text-sm space-y-1">
            <p className="font-tech uppercase tracking-wider text-[#F4C542] text-[11px]">
              Illustrative Preference Preview
            </p>
            <p>
              {activeWindow?.category} ({activeWindow?.window}) • {activePreference?.label}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-[#FFF5D6] border border-[#F4C542]/50 px-5 py-4 text-sm text-[#1A2941]">
        <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
        <p>{BRAND_CONFIG.notices.schedulesDisclaimer}</p>
      </div>
    </div>
  );
}
