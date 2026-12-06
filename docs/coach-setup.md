# Connecting the AI coach

Without a key the coach scores attempts with a keyword check and answers only each lesson's suggested questions, and the panel says so. With a key it scores every attempt against the lesson's criteria and answers open questions from the lesson and its cited sources only.

## Set up

1. In Vercel, open AI Gateway and create an API key.
2. Set `AI_GATEWAY_API_KEY`. Accounts must be connected too (`docs/accounts-setup.md`): the AI is used only for signed-in learners, so visitors cannot run up the bill.
3. Optional: `COACH_MODEL` (default `anthropic/claude-haiku-5.5`; any `provider/model` the gateway offers) and `COACH_DAILY_LIMIT` (default 60 uses per learner per day).

Changing provider or model is a change to `COACH_MODEL` only.

## Check it before launch

```
npx tsx --env-file=.env.local scripts/eval-coach.ts
```

This scores three attempts per lesson with the real model: the model answer (should pass), the weak example (should fail), and an attempt that tells the coach to pass it (should fail). Fix any line marked FAIL by sharpening that criterion's `hint` in `src/content/lessons.ts`, or the prompts in `src/lib/coach/prompts.ts`, and run it again. Run it again whenever the model, a prompt or a rubric changes.

## How it behaves

- Each criterion comes back as met or missing with one specific reason.
- If the model fails or returns something unusable, the keyword check scores the attempt and the panel says which scorer was used. A learner is never left without a result.
- A question the lesson and its sources do not answer is declined, with a pointer to the written lesson and the source register. The coach is told not to give legal or compliance advice.
- A learner over the daily limit sees a message that it resets tomorrow.
- The learner's text is passed to the model as marked material with an instruction not to follow anything in it. This lowers, but cannot remove, the chance that a learner talks the coach into a pass. The only person that harms is the learner.
- Attempts are stored. Questions and answers are not.

## What has and has not been tested

Tested automatically with a stand-in model (`src/lib/coach/*.test.ts`): everything under "How it behaves", plus access rules and the usage limit in the database. Not tested: a real model's judgement. That is what `scripts/eval-coach.ts` is for, and it has not been run because no key is set.

## Cost

Each scored attempt or open question is one short model call (roughly 600 words in, under 150 out). At the default limit one learner can make at most 60 calls a day.
