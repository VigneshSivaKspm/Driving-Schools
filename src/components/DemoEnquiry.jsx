import { Info, Lock } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export default function DemoEnquiry() {
  const handleDemoSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DCE3ED] p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#DCE3ED]">
        <div>
          <span className="inline-flex items-center gap-1.5 font-tech text-xs font-semibold uppercase tracking-wider text-[#2246A3]">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Static Presentation Interface</span>
          </span>
          <h3 className="mt-1 font-heading font-bold text-xl text-[#1A2941]">
            Course Enquiry Preview (Non-Submitting Demo)
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#FFF5D6] text-[#1A2941] font-tech text-xs font-semibold border border-[#F4C542]/60">
          Demo Controls Disabled
        </span>
      </div>

      <form onSubmit={handleDemoSubmit} className="mt-6 space-y-4" aria-describedby="demo-enquiry-notice">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="demo-name" className="block font-tech text-xs font-semibold text-[#1A2941] mb-1.5">
              Full Name
            </label>
            <input
              id="demo-name"
              type="text"
              disabled
              placeholder="Learner Name (Demo Preview)"
              className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-sm text-[#647184] cursor-not-allowed"
            />
          </div>
          <div>
            <label htmlFor="demo-phone" className="block font-tech text-xs font-semibold text-[#1A2941] mb-1.5">
              Contact Number
            </label>
            <input
              id="demo-phone"
              type="tel"
              disabled
              placeholder="+91 XXXXX XXXXX (Demo)"
              className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-sm text-[#647184] cursor-not-allowed"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="demo-email" className="block font-tech text-xs font-semibold text-[#1A2941] mb-1.5">
              Email Address
            </label>
            <input
              id="demo-email"
              type="email"
              disabled
              placeholder="learner@example.com (Demo)"
              className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-sm text-[#647184] cursor-not-allowed"
            />
          </div>
          <div>
            <label htmlFor="demo-course" className="block font-tech text-xs font-semibold text-[#1A2941] mb-1.5">
              Preferred Driving Course
            </label>
            <select
              id="demo-course"
              disabled
              defaultValue="Beginner Car Driving Course"
              className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-sm text-[#647184] cursor-not-allowed"
            >
              <option>Beginner Car Driving Course</option>
              <option>Manual Car Driving Course</option>
              <option>Automatic Car Driving Course</option>
              <option>Refresher Driving Course</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="demo-transmission" className="block font-tech text-xs font-semibold text-[#1A2941] mb-1.5">
              Manual or Automatic Preference
            </label>
            <select
              id="demo-transmission"
              disabled
              defaultValue="Manual Preference"
              className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-sm text-[#647184] cursor-not-allowed"
            >
              <option>Manual Preference</option>
              <option>Automatic Preference</option>
              <option>Not Sure Yet</option>
            </select>
          </div>
          <div>
            <label htmlFor="demo-experience" className="block font-tech text-xs font-semibold text-[#1A2941] mb-1.5">
              Previous Driving Experience
            </label>
            <select
              id="demo-experience"
              disabled
              defaultValue="Never Driven Before"
              className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-sm text-[#647184] cursor-not-allowed"
            >
              <option>Never Driven Before</option>
              <option>Basic Experience</option>
              <option>Returning Driver</option>
            </select>
          </div>
          <div>
            <label htmlFor="demo-schedule" className="block font-tech text-xs font-semibold text-[#1A2941] mb-1.5">
              Preferred Training Schedule
            </label>
            <select
              id="demo-schedule"
              disabled
              defaultValue="Morning (9:00 AM–12:00 PM)"
              className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-sm text-[#647184] cursor-not-allowed"
            >
              <option>Early Morning (6:00 AM–9:00 AM)</option>
              <option>Morning (9:00 AM–12:00 PM)</option>
              <option>Afternoon (2:00 PM–5:00 PM)</option>
              <option>Evening (5:00 PM–7:00 PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="demo-notes" className="block font-tech text-xs font-semibold text-[#1A2941] mb-1.5">
            Additional Learning Requirements
          </label>
          <textarea
            id="demo-notes"
            rows={3}
            disabled
            placeholder="Example: Parking confidence focus, refresher orientation (demonstration field — input disabled)"
            className="w-full px-4 py-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-sm text-[#647184] cursor-not-allowed resize-none"
          />
        </div>

        <button
          type="button"
          disabled
          aria-disabled="true"
          className="w-full py-3.5 px-6 rounded-xl bg-[#2246A3]/60 text-white font-heading font-semibold text-sm cursor-not-allowed"
        >
          Request Course Enquiry — Demo
        </button>

        <div
          id="demo-enquiry-notice"
          className="flex items-start gap-2.5 rounded-xl bg-[#EAF0FB] border border-[#DCE3ED] px-4 py-3 text-xs sm:text-sm text-[#1A2941]"
        >
          <Info className="w-4 h-4 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{BRAND_CONFIG.notices.enquiryDisclaimer}</p>
        </div>
      </form>
    </div>
  );
}
