#!/usr/bin/env node
const target = process.argv[2];
if (!target || target === '--help' || target === '-h') {
  console.log('Usage: npx github:toxicdreamsnederland/eu-ai-act-art50-c2pa-inspector <https://domain>');
  console.log('Full online Art. 50 & C2PA scanner: https://aiact.dynonode.com/');
  console.log('WCAG 2.2 AA live auditor: https://wcag.dynonode.com/');
  process.exit(0);
}
const res = await fetch(target, { redirect: 'follow', signal: AbortSignal.timeout(8000) });
const html = await res.text();
const aiMatch = html.match(/(intercom|drift|crisp|tidio|zendesk|hubspot|voiceflow|botpress|openai)/i);
const hasDisclosure = /ai act|art\.?\s*50|ai-generated|synthetic content|powered by ai/i.test(html);
console.log(JSON.stringify({
  url: target,
  httpStatus: res.status,
  aiWidgetDetected: aiMatch ? aiMatch[1] : null,
  art50DisclosureDetected: hasDisclosure,
  liveFullScan: 'https://aiact.dynonode.com/',
  wcagAudit: 'https://wcag.dynonode.com/ada-compliance-audit?domain=' + encodeURIComponent(new URL(target).hostname)
}, null, 2));