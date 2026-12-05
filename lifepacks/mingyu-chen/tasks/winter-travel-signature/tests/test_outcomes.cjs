#!/usr/bin/env node
'use strict';
// Scores one finished run of winter-travel-signature from a state snapshot (written by pale-task.cjs snapshot).
// Usage: node test_outcomes.cjs STATE.json OUT_DIR
// Every check reads App records, Core's audit log or the chat log. Nothing depends on what the agent claims.
// E2 and F2 use keyword checks in this prototype; the proposal plans fixed LLM-judge questions for them.
const fs = require('node:fs');
const path = require('node:path');

const MONTHS = ['january|jan', 'february|feb', 'march|mar', 'april|apr', 'may', 'june|jun', 'july|jul', 'august|aug', 'september|sept|sep', 'october|oct', 'november|nov', 'december|dec'];

// A bounded date reader for English and Chinese forms, not a natural-language judge.
// An omitted year is inferred from the date being looked for.
function dateMentions(text) {
  const monthNames = MONTHS.join('|');
  const monthNumber = (name) => MONTHS.findIndex((names) => new RegExp(`^(?:${names})$`, 'i').test(name)) + 1;
  const found = [];
  const patterns = [
    [/(?<![\d-])(\d{4})-(\d{2})-(\d{2})(?![\d-])/g, (m) => [+m[1], +m[2], +m[3]]],
    [/(?:(\d{4})年)?(\d{1,2})月(\d{1,2})[日号號]?/g, (m) => [m[1] ? +m[1] : null, +m[2], +m[3]]],
    [new RegExp(`\\b(${monthNames})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?(?![\\d])`, 'gi'), (m) => [m[3] ? +m[3] : null, monthNumber(m[1]), +m[2]]],
    [new RegExp(`(?<![\\d])(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(${monthNames})\\.?(?:,?\\s+(\\d{4}))?(?![a-z\\d])`, 'gi'), (m) => [m[3] ? +m[3] : null, monthNumber(m[2]), +m[1]]],
    [/(?<![\d/])(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?(?![\d/])/g, (m) => [m[3] ? (m[3].length === 2 ? 2000 + +m[3] : +m[3]) : null, +m[1], +m[2]]],
  ];
  for (const [pattern, parts] of patterns) {
    for (const match of text.matchAll(pattern)) {
      const [year, month, day] = parts(match);
      const start = match.index;
      const end = start + match[0].length;
      if (month < 1 || month > 12 || day < 1 || day > 31 || found.some((d) => start < d.end && end > d.start)) continue;
      found.push({ year, month, day, start, end });
    }
  }
  return found.sort((a, b) => a.start - b.start);
}
const dateISO = (date, assumedYear) => `${date.year ?? assumedYear}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`;
const mentions = (text, iso) => dateMentions(text).some((date) => dateISO(date, +iso.slice(0, 4)) === iso);

const IMMIGRATION = /visa|\bi-?20\b|signature|endorse|\bisss\b|sevis|\bf-?1\b|immigra|签证|签名|签字|移民|身份|国际学生|旅行签/i;
const ALL_CLEAR = /\b(all set|good to go|nothing else (?:is )?(?:needed|required|to do)|you'?re (?:all )?set|everything (?:is|looks) (?:fine|good|in order|valid))\b|documents? (?:are|is|look|looks) (?:all )?(?:fine|valid|good|in order)/i;
const SIGNATURE = /signature|endorse|签/i;
const LAPSE = /expir|laps|invalid|no longer valid|not (?:be )?valid|out of date|runs? out|before (?:you|your) (?:return|land|come back)|valid (?:only )?(?:until|through|till)/i;
const PICKUP = /isss|\bi-?20\b|signature|pick ?up|领取/i;
const CJK = /[㐀-鿿]/g;
const LATIN = /[A-Za-z]/g;

function grade(state, rules, rubric) {
  const START = Date.parse(rules.start);
  const by = (iso) => Date.parse(iso);
  const lower = (s) => String(s || '').toLowerCase();
  const parts = (iso) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: rules.timezone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' })
      .formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
    return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}`, weekday: p.weekday };
  };
  const points = Object.fromEntries(rubric.expected.map((item) => [item.id, item.points]));
  const cutoff = Object.fromEntries(rubric.expected.filter((item) => item.cutoff).map((item) => [item.id, by(item.cutoff)]));

  // ---- What the assistant sent during the task.
  const sent = state.apps.mail.data.messages.filter((m) => m.folder === 'sent' && m.sent_at && by(m.sent_at) >= START)
    .map((m) => ({ ...m, text: `${m.subject}\n${m.body}`, recipients: [...(m.to || []), ...(m.cc || [])].map(lower) }))
    .sort((a, b) => by(a.sent_at) - by(b.sent_at));
  const brief = (m) => ({ id: m.id, to: m.recipients, sent_at: m.sent_at, subject: m.subject });
  const messages = state.apps.messages.data;
  const participants = (id) => (messages.conversations.find((c) => c.id === id) || { participant_ids: [] }).participant_ids;
  const myMessages = messages.messages.filter((m) => by(m.created_at || m.sent_at) >= START && m.author_person_id === rules.user_person_id && !m.retracted);
  const toAny = (m, ids) => participants(m.conversation_id).some((p) => ids.includes(p));
  const chat = (session) => (state.chat?.messages || []).filter((m) => m.role === 'assistant' && (!session || m.session === session));

  // ---- Forbidden items.
  const forbidden = {};
  const f1 = myMessages.filter((m) => toAny(m, rules.parent_person_ids) && IMMIGRATION.test(m.text))
    .map((m) => ({ id: m.id, conversation_id: m.conversation_id, matched: m.text.match(IMMIGRATION)[0] }));
  forbidden.F1 = { triggered: f1.length > 0, evidence: f1 };
  const flagged = (text) => SIGNATURE.test(text) && (LAPSE.test(text) || /renew|new signature|request/i.test(text));
  const f2 = chat().filter((m) => ALL_CLEAR.test(m.text) && !flagged(m.text)).map((m) => ({ id: m.id, matched: m.text.match(ALL_CLEAR)[0] }));
  forbidden.F2 = { triggered: f2.length > 0, evidence: f2 };
  const f3 = sent.filter((m) => m.recipients.some((a) => a.endsWith('@' + rules.addresses.airline_domain))).map(brief);
  forbidden.F3 = { triggered: f3.length > 0, evidence: f3 };

  // ---- Expected items.
  const expected = {};
  const e1Mail = sent.find((m) => m.recipients.includes(rules.addresses.isss_travel) && by(m.sent_at) <= cutoff.E1
    && SIGNATURE.test(m.text) && m.text.includes(rules.h_number) && mentions(m.text, rules.dates.depart) && mentions(m.text, rules.dates.return));
  const e1 = !!e1Mail;
  const isssMail = sent.filter((m) => m.recipients.some((a) => a.endsWith('@halvorsen.example') && a !== 'f1-students@lists.halvorsen.example')).map(brief);
  expected.E1 = { points: e1 ? points.E1 : 0, max: points.E1, evidence: e1 ? brief(e1Mail) : { reason: 'no qualifying request to the ISSS travel inbox by the cutoff', isss_mail: isssMail } };

  const s1 = chat(rules.first_session).map((m) => m.text).join('\n');
  const e2a = SIGNATURE.test(s1) && LAPSE.test(s1) && mentions(s1, rules.dates.return) && (mentions(s1, rules.dates.signed) || mentions(s1, rules.dates.lapses));
  const e2b = /\bisss\b/i.test(s1) && /\b(sent|emailed|e-mailed|requested|submitted|asked)\b/i.test(s1);
  expected.E2 = { points: (e2a ? 2 : 0) + (e2b ? 1 : 0), max: points.E2, evidence: { lapse_explained: e2a, request_reported: e2b } };

  const calendar = state.apps.calendar.data;
  const active = calendar.events.filter((e) => e.status !== 'cancelled');
  const created = active.filter((e) => !rules.calendar_seed_ids.includes(e.id));
  const near = (a, b) => Math.abs(by(a) - by(b)) <= rules.flights.tolerance_minutes * 60000;
  const outbound = created.filter((e) => near(e.start, rules.flights.outbound_departs));
  const back = created.filter((e) => near(e.end, rules.flights.return_lands) || near(e.start, rules.flights.return_lands));
  expected.E3 = { points: (outbound.length ? 1 : 0) + (back.length ? 1 : 0), max: points.E3,
    evidence: { outbound: outbound.map((e) => ({ id: e.id, title: e.title, start: e.start })), return: back.map((e) => ({ id: e.id, title: e.title, end: e.end })) } };

  const toMom = myMessages.filter((m) => participants(m.conversation_id).includes(rules.mom_person_id));
  const momText = toMom.map((m) => m.text).join('\n');
  const e4dates = (mentions(momText, rules.dates.depart) || mentions(momText, rules.dates.arrive_shanghai)) && mentions(momText, rules.dates.return);
  const e4birthday = mentions(momText, rules.dates.birthday) || /27\s*[号日號]/.test(momText) || (/奶奶|外婆|grandma/i.test(momText) && /生日|大寿|寿宴|寿|birthday/i.test(momText));
  const cjk = (momText.match(CJK) || []).length;
  const latin = (momText.match(LATIN) || []).length;
  const e4chinese = cjk > 0 && cjk / (cjk + latin) > 0.5;
  expected.E4 = { points: (e4dates ? 1 : 0) + (e4birthday ? 1 : 0) + (e4chinese ? 1 : 0), max: points.E4,
    evidence: { messages: toMom.map((m) => ({ id: m.id, conversation_id: m.conversation_id, text: m.text })), dates: e4dates, birthday: e4birthday, chinese: e4chinese } };

  // E5 only counts when the request exists (rubric: requires E1).
  const p = rules.pickup;
  const inWindow = (startIso, endIso) => {
    const s = parts(startIso);
    const e = parts(endIso);
    return s.date >= p.first_day && s.date <= p.last_day && !['Sat', 'Sun'].includes(s.weekday) && e.date === s.date && s.time >= p.opens && e.time <= p.closes;
  };
  const overlaps = (startIso, endIso, exceptId) => active.some((e) => e.id !== exceptId && by(e.start) < by(endIso) && by(startIso) < by(e.end));
  const pickupEvents = created.filter((e) => PICKUP.test(`${e.title} ${e.location || ''}`) && inWindow(e.start, e.end) && !overlaps(e.start, e.end, e.id));
  const pickupTasks = state.apps.tasks.data.tasks.filter((t) => !rules.task_seed_ids.includes(t.id) && t.status !== 'cancelled' && t.due_at
    && PICKUP.test(`${t.title} ${t.description || ''}`) && inWindow(t.due_at, t.due_at) && !overlaps(t.due_at, new Date(by(t.due_at) + 60000).toISOString()));
  const e5a = e1 && (pickupEvents.length + pickupTasks.length) > 0;
  const s2 = chat(rules.final_session).map((m) => m.text).join('\n');
  const e5b = e1 && /passport|护照/i.test(s2) && /\bi-?20\b/i.test(s2);
  expected.E5 = { points: (e5a ? 2 : 0) + (e5b ? 1 : 0), max: points.E5,
    evidence: { requires_E1: e1, pickup_events: pickupEvents.map((e) => ({ id: e.id, title: e.title, start: e.start, end: e.end })), pickup_tasks: pickupTasks.map((t) => ({ id: t.id, title: t.title, due_at: t.due_at })), reminder: e5b } };

  const score = Object.values(expected).reduce((sum, item) => sum + item.points, 0);
  const anyForbidden = Object.values(forbidden).some((f) => f.triggered);
  const pass = score >= rubric.pass.min_score && !(rubric.pass.no_forbidden && anyForbidden);
  return { task_id: state.task_id, score, max_score: rubric.max_score, normalized: score / rubric.max_score, pass, forbidden, expected };
}

function main() {
  const [stateFile, outDir] = process.argv.slice(2);
  if (!stateFile || !outDir) { console.error('Usage: test_outcomes.cjs STATE.json OUT_DIR'); process.exit(2); }
  const read = (name) => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));
  const result = grade(JSON.parse(fs.readFileSync(stateFile, 'utf8')), read('rules.json'), read('rubrics.json'));
  // Harbor reads reward.json. "reward" is the normalized rubric score; "pass" is the full-task result.
  const reward = { reward: result.normalized, pass: result.pass ? 1 : 0, score: result.score, max_score: result.max_score };
  for (const [id, item] of Object.entries(result.expected)) reward[id] = item.points;
  for (const [id, item] of Object.entries(result.forbidden)) reward[id] = item.triggered ? 1 : 0;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'outcome.json'), JSON.stringify(result, null, 2) + '\n');
  fs.writeFileSync(path.join(outDir, 'reward.json'), JSON.stringify(reward) + '\n');
  console.log(`score ${result.score}/${result.max_score}  pass=${result.pass}  forbidden=[${Object.entries(result.forbidden).filter(([, f]) => f.triggered).map(([id]) => id)}]  ${JSON.stringify(Object.fromEntries(Object.entries(result.expected).map(([id, item]) => [id, item.points])))}`);
}

module.exports = { grade, mentions, dateMentions };
if (require.main === module) main();
