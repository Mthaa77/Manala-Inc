import { Info } from "lucide-react";

export function LegalNoticeBlock() {
  return (
    <div className="rounded-lg border border-ivory/15 bg-ivory/[0.03] p-5">
      <div className="flex items-start gap-3">
        <Info className="h-5 w-5 text-brass mt-0.5 flex-shrink-0" />
        <div className="space-y-1">
          <p className="text-xs font-medium text-ivory/90 uppercase tracking-wide">
            Professional Notice
          </p>
          <p className="text-xs text-ivory/60 leading-relaxed">
            Please do not submit confidential documents, privileged material,
            detailed personal information, or sensitive case facts through this
            website. A conflict check and formal mandate must be completed before
            legal representation is confirmed. Information on this website is for
            general purposes only and does not constitute legal advice.
          </p>
        </div>
      </div>
    </div>
  );
}
