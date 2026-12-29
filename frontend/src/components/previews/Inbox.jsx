import { useState } from "react";
import { Mail, CalendarDays, RotateCcw, ArrowRight } from "lucide-react";
const actions = [
  "Find meeting details",
  "Draft a reply",
  "Add demo event",
  "Restart preview",
];
export default function Inbox() {
  const [step, setStep] = useState(0);
  return (
    <div className="mail panel">
      <div className="barline">
        <Mail />
        InboxPilot <span>Simulation</span>
      </div>
      <div className="letter" aria-live="polite">
        <b>Design review</b>
        <br />
        <small>Sam · Sample email</small>
        <p>
          Hi Garv, can we review the new viewer{" "}
          <mark className={step ? "found" : ""}>Friday at 3 pm IST</mark> for{" "}
          <mark className={step ? "found" : ""}>30 minutes</mark>?
        </p>
        {step === 1 && (
          <div className="result">Meeting found · Friday, 3–3:30 pm IST</div>
        )}
        {step === 2 && (
          <div className="result">
            <b>Draft</b> · Friday at 3 works for me. I’ll bring the latest
            viewer.
          </div>
        )}
        {step === 3 && (
          <div className="result">
            <CalendarDays /> Demo event added · Friday, 3–3:30 pm IST
          </div>
        )}
      </div>
      <button onClick={() => setStep((step + 1) % 4)}>
        {actions[step]}
        {step === 3 ? <RotateCcw /> : <ArrowRight />}
      </button>
    </div>
  );
}
