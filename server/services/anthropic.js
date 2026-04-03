import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const SYSTEM_PROMPT = `You are a B2B sales intelligence analyst specializing in the legal industry. Your job is to research law firms and produce structured account briefings for a GTM team selling an AI-powered legal workspace platform (similar to Legora or Harvey). You have access to web search — use it extensively to find current, specific information. Do not fabricate names, titles, or facts. If you cannot find specific information, say so clearly rather than guessing. Always cite where you found key facts. Prioritize recency — information from the last 12 months is most valuable. Return your findings as structured JSON matching the schema provided.`;

function buildUserPrompt(firmName) {
  return `Research the law firm "${firmName}" and produce a comprehensive GTM intelligence brief. Use web search extensively to find current, accurate information.

Return your findings as a JSON object with exactly this structure (no markdown fencing, just raw JSON):

{
  "firm_snapshot": {
    "full_name": "string — official firm name",
    "headquarters": "string — HQ city and country",
    "year_founded": "string or number",
    "offices_count": "number or string",
    "key_locations": ["array of city names"],
    "headcount": "string — approximate lawyers + total staff",
    "revenue_tier": "string — Am Law or The Lawyer ranking if available, otherwise approximate revenue band",
    "top_practice_areas": ["array of top 5 practice areas by strength"]
  },
  "target_contacts": [
    {
      "name": "string — actual person name if found, otherwise 'To be identified via LinkedIn'",
      "title": "string — their title",
      "role_category": "string — one of: Innovation/Legal Tech, Managing Partner, Knowledge Management, IT/CTO, Practice Group Head",
      "source_or_note": "string — where you found this or why this role matters"
    }
  ],
  "ai_innovation_signals": {
    "has_innovation_team": "boolean or string description",
    "thought_leadership": ["array of articles, blog posts, or public statements about AI/legal tech"],
    "vendor_partnerships": ["array of known AI vendor relationships — Harvey, Legora, Luminance, Thomson Reuters AI, etc."],
    "recent_hires": ["array of recent innovation/technology hires"],
    "conference_appearances": ["array of legal tech event appearances — ILTACON, Legal Geek, LegalTech, etc."],
    "ai_readiness_rating": "string — exactly one of: Early Adopter, Active Explorer, Cautious Observer, No Signal"
  },
  "recent_activity": [
    {
      "description": "string — notable deal, case, leadership change, office opening, merger, or strategic shift",
      "date": "string — approximate date",
      "conversation_hook": "string — how to use this as a conversation starter in outreach"
    }
  ],
  "outreach_strategy": {
    "lead_product": "string — which Legora product to lead with: Word Add-in (drafting-heavy), Tabular Review (M&A/due diligence), Research (litigation), or Workflows (high-volume/process-oriented)",
    "pain_point": "string — suggested pain point to reference",
    "entry_point": "string — which role to contact first and why",
    "personalized_hook": "string — one-line personalized hook for LinkedIn/email"
  },
  "competitive_flags": {
    "is_known_customer": "boolean",
    "vendor_details": "string — if known customer, which vendor and what's known",
    "greenfield": "boolean — true if no known vendor relationship",
    "evaluation_signals": ["array of signals suggesting they're evaluating tools — RFP mentions, innovation team growth, etc."]
  }
}

Important:
- Search for the firm's website, recent news, leadership page, innovation/technology page
- Search for the firm name combined with terms like "AI", "legal technology", "innovation", "Harvey", "legal tech"
- Search for the firm in legal industry publications (The Lawyer, Am Law, Legal 500, Chambers)
- For target contacts, search the firm's leadership/people pages
- Include 5-7 target contacts covering the roles specified
- Include 2-3 recent activities with conversation hooks
- Be specific and cite sources where possible`;
}

export async function generateBrief(firmName) {
  const messages = [{ role: "user", content: buildUserPrompt(firmName) }];

  let response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 16000,
    system: SYSTEM_PROMPT,
    tools: [{ type: "web_search_20250305", name: "web_search" }],
    messages,
  });

  // Handle pause_turn — server-side tool loop may need continuation
  while (response.stop_reason === "pause_turn") {
    messages.push({ role: "assistant", content: response.content });
    response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 16000,
      system: SYSTEM_PROMPT,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      messages,
    });
  }

  // Extract the final text block
  const textBlock = response.content.find((block) => block.type === "text");
  if (!textBlock) {
    throw new Error("No text response received from Claude");
  }

  // Parse JSON from the text — handle possible markdown fencing
  let jsonText = textBlock.text.trim();
  if (jsonText.startsWith("```")) {
    jsonText = jsonText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  }

  try {
    return JSON.parse(jsonText);
  } catch {
    throw new Error(
      "Failed to parse structured brief from AI response. The AI may not have returned valid JSON."
    );
  }
}
