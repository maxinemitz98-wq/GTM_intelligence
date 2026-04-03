import { useState } from "react";
import BriefCard from "./BriefCard.jsx";
import { briefToMarkdown } from "../utils/markdown.js";

const readinessColors = {
  "Early Adopter": "bg-green-100 text-green-800",
  "Active Explorer": "bg-amber-100 text-amber-800",
  "Cautious Observer": "bg-gray-100 text-gray-700",
  "No Signal": "bg-red-100 text-red-800",
};

function Label({ children }) {
  return <span className="text-xs font-medium uppercase tracking-wide text-slate-400">{children}</span>;
}

function Value({ children }) {
  return <span className="text-sm text-slate-900">{children}</span>;
}

function Field({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5">
      <Label>{label}</Label>
      <Value>{String(value)}</Value>
    </div>
  );
}

function Tag({ children, className = "" }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${className || "bg-indigo-50 text-indigo-700"}`}>
      {children}
    </span>
  );
}

function FirmSnapshot({ data }) {
  if (!data) return null;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label="Full Name" value={data.full_name} />
        <Field label="Headquarters" value={data.headquarters} />
        <Field label="Founded" value={data.year_founded} />
        <Field label="Offices" value={data.offices_count} />
        <Field label="Headcount" value={data.headcount} />
        <Field label="Revenue Tier" value={data.revenue_tier} />
      </div>
      {data.key_locations?.length > 0 && (
        <div>
          <Label>Key Locations</Label>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {data.key_locations.map((loc, i) => (
              <Tag key={i}>{loc}</Tag>
            ))}
          </div>
        </div>
      )}
      {data.top_practice_areas?.length > 0 && (
        <div>
          <Label>Top Practice Areas</Label>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {data.top_practice_areas.map((area, i) => (
              <Tag key={i}>{area}</Tag>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TargetContacts({ data }) {
  if (!data?.length) return <p className="text-sm text-slate-500">No contacts found.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 text-left">
            <th className="pb-2 pr-4 font-medium text-slate-500">Name</th>
            <th className="pb-2 pr-4 font-medium text-slate-500">Title</th>
            <th className="pb-2 pr-4 font-medium text-slate-500">Category</th>
            <th className="pb-2 font-medium text-slate-500">Source / Note</th>
          </tr>
        </thead>
        <tbody>
          {data.map((contact, i) => (
            <tr key={i} className="border-b border-gray-50">
              <td className="py-2.5 pr-4 font-medium text-slate-900">{contact.name}</td>
              <td className="py-2.5 pr-4 text-slate-700">{contact.title}</td>
              <td className="py-2.5 pr-4">
                <Tag>{contact.role_category}</Tag>
              </td>
              <td className="py-2.5 text-slate-500">{contact.source_or_note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AiSignals({ data }) {
  if (!data) return null;
  const rating = data.ai_readiness_rating || "No Signal";
  const colorClass = readinessColors[rating] || readinessColors["No Signal"];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Label>AI Readiness</Label>
        <Tag className={colorClass}>{rating}</Tag>
      </div>
      <Field label="Innovation Team" value={typeof data.has_innovation_team === "boolean" ? (data.has_innovation_team ? "Yes" : "No") : data.has_innovation_team} />
      {data.thought_leadership?.length > 0 && (
        <div>
          <Label>Thought Leadership</Label>
          <ul className="mt-1.5 space-y-1">
            {data.thought_leadership.map((item, i) => (
              <li key={i} className="text-sm text-slate-700">- {item}</li>
            ))}
          </ul>
        </div>
      )}
      {data.vendor_partnerships?.length > 0 && (
        <div>
          <Label>Vendor Partnerships</Label>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {data.vendor_partnerships.map((v, i) => (
              <Tag key={i} className="bg-purple-50 text-purple-700">{v}</Tag>
            ))}
          </div>
        </div>
      )}
      {data.recent_hires?.length > 0 && (
        <div>
          <Label>Recent Hires</Label>
          <ul className="mt-1.5 space-y-1">
            {data.recent_hires.map((item, i) => (
              <li key={i} className="text-sm text-slate-700">- {item}</li>
            ))}
          </ul>
        </div>
      )}
      {data.conference_appearances?.length > 0 && (
        <div>
          <Label>Conference Appearances</Label>
          <ul className="mt-1.5 space-y-1">
            {data.conference_appearances.map((item, i) => (
              <li key={i} className="text-sm text-slate-700">- {item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function RecentActivity({ data }) {
  if (!data?.length) return <p className="text-sm text-slate-500">No recent activity found.</p>;
  return (
    <div className="space-y-4">
      {data.map((item, i) => (
        <div key={i} className="rounded-md border border-gray-100 bg-gray-50 p-4">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm font-medium text-slate-900">{item.description}</p>
            {item.date && (
              <span className="flex-shrink-0 text-xs text-slate-400">{item.date}</span>
            )}
          </div>
          {item.conversation_hook && (
            <p className="mt-2 text-sm text-indigo-700">
              <span className="font-medium">Hook:</span> {item.conversation_hook}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function OutreachStrategy({ data }) {
  if (!data) return null;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-indigo-100 bg-indigo-50 p-4">
          <Label>Lead Product</Label>
          <p className="mt-1 text-sm font-medium text-indigo-900">{data.lead_product}</p>
        </div>
        <div className="rounded-md border border-indigo-100 bg-indigo-50 p-4">
          <Label>Entry Point</Label>
          <p className="mt-1 text-sm font-medium text-indigo-900">{data.entry_point}</p>
        </div>
      </div>
      <Field label="Pain Point" value={data.pain_point} />
      {data.personalized_hook && (
        <div className="rounded-md border border-gray-200 bg-white p-4">
          <Label>Personalized Hook</Label>
          <p className="mt-1 text-sm italic text-slate-800">"{data.personalized_hook}"</p>
        </div>
      )}
    </div>
  );
}

function CompetitiveFlags({ data }) {
  if (!data) return null;
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        {data.is_known_customer ? (
          <Tag className="bg-amber-100 text-amber-800">Known Customer</Tag>
        ) : data.greenfield ? (
          <Tag className="bg-green-100 text-green-800">Greenfield Opportunity</Tag>
        ) : (
          <Tag className="bg-gray-100 text-gray-700">Unknown Status</Tag>
        )}
      </div>
      {data.vendor_details && <Field label="Vendor Details" value={data.vendor_details} />}
      {data.evaluation_signals?.length > 0 && (
        <div>
          <Label>Evaluation Signals</Label>
          <ul className="mt-1.5 space-y-1">
            {data.evaluation_signals.map((signal, i) => (
              <li key={i} className="text-sm text-slate-700">- {signal}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function BriefDisplay({ brief, firmName, onReset }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const md = briefToMarkdown(brief, firmName);
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          {brief.firm_snapshot?.full_name || firmName}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-gray-50"
          >
            {copied ? "Copied!" : "Copy as Markdown"}
          </button>
          <button
            onClick={onReset}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            New Brief
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <BriefCard title="Firm Snapshot" icon="🏢">
          <FirmSnapshot data={brief.firm_snapshot} />
        </BriefCard>

        <BriefCard title="Target Contacts" icon="👤">
          <TargetContacts data={brief.target_contacts} />
        </BriefCard>

        <BriefCard title="AI & Innovation Signals" icon="🔬">
          <AiSignals data={brief.ai_innovation_signals} />
        </BriefCard>

        <BriefCard title="Recent Activity & Conversation Hooks" icon="📰">
          <RecentActivity data={brief.recent_activity} />
        </BriefCard>

        <BriefCard title="Outreach Strategy" icon="🎯">
          <OutreachStrategy data={brief.outreach_strategy} />
        </BriefCard>

        <BriefCard title="Competitive Flags" icon="🚩">
          <CompetitiveFlags data={brief.competitive_flags} />
        </BriefCard>
      </div>
    </div>
  );
}
