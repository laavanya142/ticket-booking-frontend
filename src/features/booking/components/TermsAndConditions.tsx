import React, { useState } from 'react';
import { FileText, ChevronDown, ChevronUp, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface TermsAndConditionsProps {
  accepted: boolean;
  onToggleAccept: () => void;
}

export const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({
  accepted,
  onToggleAccept,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-4 text-white shadow-xl">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-red-500" /> Booking Terms & Conditions
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs text-zinc-400 hover:text-white transition flex items-center gap-1 font-medium"
        >
          {isExpanded ? 'Collapse' : 'Read All'}
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      <div className="text-xs text-zinc-400 space-y-2 leading-relaxed">
        <p>
          1. <strong className="text-zinc-200">Cancellation & Refund:</strong> Tickets booked with refundable showtime slots are eligible for up to 80% refund if cancelled 4 hours prior to showtime.
        </p>
        
        {isExpanded && (
          <div className="space-y-2 pt-2 border-t border-zinc-800 text-zinc-400">
            <p>
              2. <strong className="text-zinc-200">Age Certification:</strong> For 'A' rated movies, entry is strictly restricted to viewers aged 18 and above with valid photo ID.
            </p>
            <p>
              3. <strong className="text-zinc-200">Outside Food & Beverages:</strong> Outside food and drink items are strictly forbidden inside cinema premises as per venue rules.
            </p>
            <p>
              4. <strong className="text-zinc-200">E-Ticket Scanning:</strong> Show your digital QR code e-ticket directly on your smartphone at the cinema usher gate.
            </p>
          </div>
        )}
      </div>

      {/* Checkbox agreement */}
      <label className="flex items-start gap-3 p-3 rounded-2xl bg-zinc-950 border border-zinc-800 cursor-pointer select-none group">
        <input
          type="checkbox"
          checked={accepted}
          onChange={onToggleAccept}
          className="mt-0.5 w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-red-600 focus:ring-red-500 focus:ring-offset-zinc-950"
        />
        <span className="text-xs text-zinc-300 font-medium group-hover:text-white transition">
          I agree to the <strong className="text-white">Cancellation Policy</strong>, <strong className="text-white">Venue Rules</strong>, and <strong className="text-white">Terms of Service</strong>.
        </span>
      </label>
    </div>
  );
};
