export function briefToMarkdown(brief, firmName) {
  const lines = [];
  const s = brief.firm_snapshot;

  lines.push(`# GTM Intelligence Brief: ${s?.full_name || firmName}`);
  lines.push("");

  // Firm Snapshot
  lines.push("## 1. Firm Snapshot");
  if (s) {
    lines.push(`- **Full Name:** ${s.full_name || "N/A"}`);
    lines.push(`- **Headquarters:** ${s.headquarters || "N/A"}`);
    lines.push(`- **Founded:** ${s.year_founded || "N/A"}`);
    lines.push(`- **Offices:** ${s.offices_count || "N/A"}`);
    lines.push(`- **Headcount:** ${s.headcount || "N/A"}`);
    lines.push(`- **Revenue Tier:** ${s.revenue_tier || "N/A"}`);
    if (s.key_locations?.length) {
      lines.push(`- **Key Locations:** ${s.key_locations.join(", ")}`);
    }
    if (s.top_practice_areas?.length) {
      lines.push(`- **Top Practice Areas:** ${s.top_practice_areas.join(", ")}`);
    }
  }
  lines.push("");

  // Target Contacts
  lines.push("## 2. Target Contacts");
  if (brief.target_contacts?.length) {
    lines.push("| Name | Title | Category | Source |");
    lines.push("|------|-------|----------|--------|");
    for (const c of brief.target_contacts) {
      lines.push(`| ${c.name || ""} | ${c.title || ""} | ${c.role_category || ""} | ${c.source_or_note || ""} |`);
    }
  } else {
    lines.push("No contacts identified.");
  }
  lines.push("");

  // AI & Innovation Signals
  lines.push("## 3. AI & Innovation Signals");
  const ai = brief.ai_innovation_signals;
  if (ai) {
    lines.push(`- **AI Readiness Rating:** ${ai.ai_readiness_rating || "No Signal"}`);
    lines.push(`- **Innovation Team:** ${typeof ai.has_innovation_team === "boolean" ? (ai.has_innovation_team ? "Yes" : "No") : ai.has_innovation_team || "Unknown"}`);
    if (ai.thought_leadership?.length) {
      lines.push("- **Thought Leadership:**");
      ai.thought_leadership.forEach((t) => lines.push(`  - ${t}`));
    }
    if (ai.vendor_partnerships?.length) {
      lines.push(`- **Vendor Partnerships:** ${ai.vendor_partnerships.join(", ")}`);
    }
    if (ai.recent_hires?.length) {
      lines.push("- **Recent Hires:**");
      ai.recent_hires.forEach((h) => lines.push(`  - ${h}`));
    }
    if (ai.conference_appearances?.length) {
      lines.push("- **Conference Appearances:**");
      ai.conference_appearances.forEach((c) => lines.push(`  - ${c}`));
    }
  }
  lines.push("");

  // Recent Activity
  lines.push("## 4. Recent Activity & Conversation Hooks");
  if (brief.recent_activity?.length) {
    for (const item of brief.recent_activity) {
      lines.push(`### ${item.description}`);
      if (item.date) lines.push(`*${item.date}*`);
      if (item.conversation_hook) lines.push(`> **Hook:** ${item.conversation_hook}`);
      lines.push("");
    }
  } else {
    lines.push("No recent activity found.");
  }
  lines.push("");

  // Outreach Strategy
  lines.push("## 5. Outreach Strategy");
  const o = brief.outreach_strategy;
  if (o) {
    lines.push(`- **Lead Product:** ${o.lead_product || "N/A"}`);
    lines.push(`- **Pain Point:** ${o.pain_point || "N/A"}`);
    lines.push(`- **Entry Point:** ${o.entry_point || "N/A"}`);
    if (o.personalized_hook) {
      lines.push(`- **Personalized Hook:** "${o.personalized_hook}"`);
    }
  }
  lines.push("");

  // Competitive Flags
  lines.push("## 6. Competitive Flags");
  const cf = brief.competitive_flags;
  if (cf) {
    lines.push(`- **Known Customer:** ${cf.is_known_customer ? "Yes" : "No"}`);
    if (cf.vendor_details) lines.push(`- **Vendor Details:** ${cf.vendor_details}`);
    lines.push(`- **Greenfield Opportunity:** ${cf.greenfield ? "Yes" : "No"}`);
    if (cf.evaluation_signals?.length) {
      lines.push("- **Evaluation Signals:**");
      cf.evaluation_signals.forEach((s) => lines.push(`  - ${s}`));
    }
  }

  return lines.join("\n");
}
