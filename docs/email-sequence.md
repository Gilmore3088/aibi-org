# Follow-up sequence: playbooks to paid course

Five emails for MailerLite, sent to people who requested the playbooks. Each has one purpose and one link. Replace bracketed items before sending.

| # | Send | Purpose |
|---|---|---|
| 1 | Immediately | Deliver the playbooks |
| 2 | Day 2 | Get one playbook used |
| 3 | Day 5 | Start the free course |
| 4 | Day 9 | Show what practice with the coach is like |
| 5 | Day 14 | Offer the paid course |

Stop the sequence for anyone who buys the paid course.

## 1. Your three AI playbooks

Sent by the product (Resend), not MailerLite. See `playbooksEmail` in `src/lib/email/templates.ts`.

## 2. Subject: The one-page card to put on your desk today

Hello [FIRST NAME],

Of the three playbooks, start with "What never to paste into an AI tool." It is one page. Print it and keep it by your screen.

It sorts information into three groups: never, approved tools only, and generally fine. Most mistakes with AI at a bank come from the first group.

[LINK: Open the desk reference]

## 3. Subject: Four free lessons, about ten minutes each

Hello [FIRST NAME],

The playbooks tell you what to do. The free course lets you practice it.

"Your First Hour with AI at the Bank" is four short lessons. In each one you watch a task done the wrong way and the right way, try it yourself, and leave with a tool. There is no payment and no card.

[LINK: Start lesson 1]

## 4. Subject: What the practice coach checks

Hello [FIRST NAME],

In every lesson you write your own request and an AI coach scores it against three stated criteria. You see the criteria before you start, and you can try as often as you like.

Here is one from the lesson on summarizing a loan package:

1. Uses de-identified data
2. Sets the reader and structure
3. Makes figures traceable

Most people miss the third on their first try. The fix is one sentence.

[LINK: Try it]

## 5. Subject: Ten tools for everyday bank work

Hello [FIRST NAME],

"AI Foundations for Bankers" is ten lessons of about twelve minutes. Each ends with a tool you keep: a credit brief template, a verification checklist, a letter prompt set, and seven more.

After each lesson you enter how long the task takes you now and how long it took with the tool. The course shows your hours saved from your own numbers.

It is [PRICE], paid once.

[LINK: See the course]

## Notes

- Send from a named person at a monitored address.
- Every email needs your postal address and an unsubscribe link; MailerLite adds both.
- Do not add claims about time saved by other learners unless you have real figures.

## MailerLite setup (created November 21, 2026)

- Group: "Learning Hub · Playbook Leads", ID `204821635030582701`. The playbook form (BP-06) should add leads to this group.
- Automation: "Learning Hub — Playbooks to Foundations (draft)", ID `204821645617006155`. Emails 2 to 5 with delays of 2, 3, 4 and 5 days. It is switched off.
- Before switching it on: replace the four bracketed links and [PRICE], confirm the sender address, and send yourself a test.
- The account also has older AiBI automations that are still active. They use different groups and were not changed.
