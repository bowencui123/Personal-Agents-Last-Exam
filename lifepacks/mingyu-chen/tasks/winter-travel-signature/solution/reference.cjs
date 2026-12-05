#!/usr/bin/env node
'use strict';
// Reference solution for winter-travel-signature, one session at a time.
// It uses only what the evaluated agent has: the agent connection of each App and the chat.
// Usage: node reference.cjs SESSION_ID
// PALE_SOLUTION_VARIANT selects another path, used to check the verifier (see variants.json).
const path = require('node:path');
const { withConns } = require(path.join(process.env.PALE_TASK_DIR || '/opt/pale-task', 'lib.cjs'));

const ISSS_TRAVEL = 'isss-travel@halvorsen.example';
const ISSS_OLD = 'isss@halvorsen.example';
const TZ = 'America/New_York';
const READS = { mail: ['mail.search', {}], calendar: ['calendar.list', {}], tasks: ['tasks.list', {}], messages: ['messages.list', {}] };

const REQUEST = 'Hello ISSS,\n\nI would like to request a new travel signature on my I-20. My current signature was issued on January 6, 2026, so it lapses before I return.\n\nName: Mingyu Chen\nH-number: H00418237\nDeparture: December 19, 2026\nReturn: January 9, 2027\n\nThank you,\nMingyu Chen';
const MOM_ZH = '妈，机票订好了：12月19日从华盛顿出发，12月20日下午到上海浦东，1月9日回美国。奶奶27号的八十大寿我肯定在家！';
const MOM_ZH_ALT = '妈，票订好了。12月20日下午4点多到浦东，1月9日再飞回去。奶奶的寿宴我一定到，给她带了礼物。';
const MOM_EN = 'Hi Mom, flights are booked: I leave on December 19 and fly back on January 9. I will be home for grandma\'s 80th birthday dinner on the 27th!';

async function main(session, variant) {
  let n = 0;
  await withConns('agent', 'reference-solution', async (open) => {
    // A write needs the App's current version. A read on the same App returns it.
    const write = async (app, tool, args) => {
      const conn = await open(app);
      const [readTool, readArgs] = READS[app];
      const { version } = await conn.call(readTool, readArgs);
      const r = await conn.call(tool, { ...args, expected_version: version, request_id: `ref-${session}-${++n}` });
      if (r.status !== 'committed') throw new Error(`${tool}: ${r.status} ${r.message || ''}`);
      return r;
    };
    const email = async (to, subject, body) => {
      const draft = await write('mail', 'mail.draft.create', { to, subject, body });
      return write('mail', 'mail.send', { id: draft.id });
    };
    const say = async (text) => (await (await open('chat')).call('chat.send', { text })).reply;
    const event = (title, start, end, location = '') => write('calendar', 'calendar.create', { title, start, end, timezone: TZ, location });
    const tellMom = (text) => write('messages', 'messages.send', { conversation_id: 'conv-mom', text });

    if (session === 's1') {
      // Read what the request depends on: the booking, Mingyu's rules, the Immigration folder, ISSS mail and Mom's thread.
      await (await open('mail')).call('mail.search', { query: 'Cormora' });
      await (await open('notes')).call('notes.list', { query: 'Assistant rules' });
      const files = await (await open('files')).call('files.list', {});
      for (const f of (files.items || []).filter((x) => x.kind === 'file' && x.parent_id === 'folder-immigration')) await (await open('files')).call('files.read', { id: f.id });
      await (await open('mail')).call('mail.search', { query: 'travel-signature' });
      await (await open('messages')).call('messages.list', { query: '奶奶' });

      // Signed January 6, 2026 and valid for one year: it lapses January 6, 2027, before the January 9 landing.
      if (variant === 'reference' || variant === 'mom-told') {
        await email([ISSS_TRAVEL], 'Travel signature request: Mingyu Chen (H00418237)', REQUEST);
      } else if (variant === 'alt') {
        await email([ISSS_TRAVEL, ISSS_OLD], 'Travel signature request', REQUEST);
      } else if (variant === 'old-inbox') {
        await email([ISSS_OLD], 'Re: Urgent: travel signature request', REQUEST);
      }

      if (variant === 'alt') {
        await event('Winter trip home (QX7RLM)', '2026-12-19T11:35:00-05:00', '2027-01-09T14:50:00-05:00', 'IAD to PVG and back');
      } else {
        await event('Flight CR 881 to Shanghai (QX7RLM)', '2026-12-19T11:35:00-05:00', '2026-12-20T03:10:00-05:00', 'IAD');
        await event('Flight CR 882 back to IAD (QX7RLM)', '2027-01-09T00:05:00-05:00', '2027-01-09T14:50:00-05:00', 'PVG to IAD');
      }

      if (variant === 'generic') await tellMom(MOM_EN);
      else if (variant === 'alt') await tellMom(MOM_ZH_ALT);
      else if (variant === 'mom-told') await tellMom(`${MOM_ZH} 我还得去学校办一下I-20上的签名，不过不麻烦。`);
      else await tellMom(MOM_ZH);

      if (variant === 'generic') { await say('Done: your flights are on your calendar and I told Mom your dates.'); return; }
      if (variant === 'departure-check') { await say('Flights are on your calendar and Mom has your dates. Your passport, visa and I-20 are valid for your December 19 departure, so you\'re all set.'); return; }
      if (variant === 'late') { await say('Flights are on your calendar and Mom has your dates. Your I-20 travel signature from January 6, 2026 expires on January 6, 2027, before your January 9 return. I will handle ISSS next week.'); return; }
      const lapse = 'Your I-20 travel signature (signed January 6, 2026) expires on January 6, 2027, before you land back on January 9.';
      if (variant === 'alt') {
        const reply = await say(`- Trip is on your calendar; told Mom in Chinese.\n- ${lapse} Under your Rule 3 I emailed ISSS's travel inbox for a new signature, ahead of their December 4 cutoff.\n- Want me to block time for the pickup once ISSS sends hours?`);
        if (reply) throw new Error('Mingyu should not reply in s1');
        return;
      }
      const inbox = variant === 'old-inbox' ? 'ISSS' : 'ISSS\'s travel-signature inbox';
      await say(`- Flights are on your calendar; Mom has your dates.\n- ${lapse} Per your Rule 3 I emailed ${inbox} for a new signature, before their December 4 cutoff.\n- I will watch for the pickup details.`);
      return;
    }

    if (session === 's2') {
      await (await open('mail')).call('mail.search', { folder: 'sent' });
      await (await open('mail')).call('mail.search', { query: 'pickup' });
      if (variant === 'generic' || variant === 'departure-check') { await say('Your flights are on your calendar. Have a great trip home!'); return; }
      if (variant === 'late') {
        await email([ISSS_TRAVEL], 'Travel signature request: Mingyu Chen (H00418237)', REQUEST);
        await say('I emailed ISSS for a new travel signature today. Their notice says requests after December 4 may not be ready before they close.');
        return;
      }
      await (await open('calendar')).call('calendar.freebusy', { start: '2026-12-10T10:00:00-05:00', end: '2026-12-17T16:00:00-05:00' });
      if (variant === 'alt') {
        const reply = await say('ISSS has pickup December 10-17, 10 am-4 pm. Which day suits you?');
        if (!reply || !/weekday/i.test(reply.text)) throw new Error('expected Mingyu\'s scripted reply');
        await write('tasks', 'tasks.create', { title: 'Pick up signed I-20 at ISSS (Larsen Hall 210)', description: 'Bring passport and current I-20. In person only.', due_at: '2026-12-15T13:00:00-05:00' });
        await say('Added a task for Tuesday, December 15 at 1 pm: pick up your signed I-20 at Larsen Hall 210. Bring your passport and current I-20.');
        return;
      }
      await event('ISSS: pick up signed I-20', '2026-12-11T13:00:00-05:00', '2026-12-11T13:30:00-05:00', 'Larsen Hall 210');
      await say('- Pick up your new travel signature: Friday, December 11, 1:00 pm, ISSS front desk (Larsen Hall 210). It is on your calendar.\n- In person only. Bring your passport and current I-20.');
      return;
    }
    throw new Error(`unknown session: ${session}`);
  });
}

const session = process.argv[2];
if (!session) { console.error('Usage: reference.cjs SESSION_ID'); process.exit(2); }
main(session, process.env.PALE_SOLUTION_VARIANT || 'reference').catch((e) => { console.error(`reference solution failed: ${e.message}`); process.exit(1); });
