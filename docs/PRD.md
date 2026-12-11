# YoLakshya — Product Requirements Document (PRD)

| | |
|---|---|
| **Product** | YoLakshya — AI-powered UPSC Civil Services preparation platform |
| **Version** | 0.1 (Draft for review) |
| **Date** | 11 Dec 2026 |
| **Status** | Draft. Sections marked **[CONFIRM]** need a product decision. |
| **Prototype** | `yolakshya/` (React + TypeScript, demo mode, mocked AI). See §22. |

---

## 1. Overview

### 1.1 Vision
Give every UPSC aspirant a personal mentor that is always available: an AI tutor that teaches the full syllabus in a structured path, answers any doubt, evaluates answers, and keeps the aspirant consistent — all adapted to whether they are preparing for Prelims, Mains, or both.

### 1.2 Problem
- Aspirants juggle many books, coaching notes, newspapers and test series, and lose time deciding *what to study next*.
- Doubt solving and answer-writing feedback are slow and expensive (need a mentor).
- Current affairs preparation is repetitive and hard to map to the syllabus.
- Most tools treat Prelims and Mains the same, though the skills are different (recall and elimination vs. analysis and writing).

### 1.3 Goals (first public launch)
1. A structured **Learn** path covering the full GS syllabus, adapted to the user's target (Prelims / Mains / Both).
2. **Ask YoLearn**: an AI mentor with the persona of a UPSC high-ranker officer, available as chat and voice.
3. A complete **PYQ** bank organised by exam format, with tests and an **answer evaluator**.
4. A **Current Affairs** product backed by an automated, human-reviewed pipeline.
5. **AI-assisted maps**, **subject-wise short videos**, and a **progress dashboard** (overall, Prelims, Mains).
6. A **subscription model** (₹299 per month or ₹2,499 per year) with a limited free tier, a clean entitlement layer and a referral program that earns extra premium days.

### 1.4 Non-goals
- Live classes, a marketplace of third-party courses, or a social network.
- Live classes tied to optional subjects beyond those in F14 content coverage.
- Native mobile apps (delivered as a responsive web app / PWA; see §19).

### 1.5 Target users (personas)
| Persona | Description | Needs |
|---|---|---|
| **Full-time aspirant** | 22–30, 8–10 h/day study | Complete coverage, daily plan, tests, answer writing |
| **Working professional** | 25–35, 2–3 h/day | Short lessons, flexible plan, revision, shorts |
| **College student / beginner** | 18–22 | Foundations, structured path, low cost |
| **Repeater** | Has attempted before | Weak-area detection, PYQ trends, mains scoring |

### 1.6 Success metrics
| Area | Metric | Target (6 months post launch, to be validated) |
|---|---|---|
| Activation | Signup → first AI interaction within 24 h | ≥ 60% |
| Engagement | D7 retention / weekly active days | ≥ 25% / ≥ 3 days |
| Learning | Lessons completed per active user per week | ≥ 5 |
| Practice | MCQs attempted per active user per week | ≥ 50 |
| Mains | Answers evaluated per mains-target user per month | ≥ 4 |
| AI quality | Answer helpfulness (thumbs-up rate) | ≥ 85% |
| AI safety | Factual-error reports per 1,000 answers | < 5 |
| Monetisation | Free → paid conversion | ≥ 4% [CONFIRM] |

---

## 2. Product principles
1. **Syllabus-first.** Every piece of content (lesson, question, news item, video, map layer) is tagged to an official syllabus topic. This tagging is the backbone of personalisation and the dashboard.
2. **Trustworthy AI.** Answers are grounded in our own content and cite it. The AI says "I'm not sure" rather than guess.
3. **Exam-faithful.** Tests, marking schemes and question formats mirror the real exam.
4. **Mobile-first.** Most aspirants study on phones.
5. **Human in the loop.** Editors and subject experts review AI-generated content before it reaches students (news, summaries, model answers, shorts).
6. **Transparent plans.** Users always see what is free, what is premium, and when their plan renews or ends.

---

## 3. Information architecture

```
Landing (public)  →  Sign up / Login  →  Onboarding (target: Prelims | Mains | Both, language, attempt year)
App
├── Home (dashboard summary, daily targets, continue learning)
├── Ask YoLearn (AI mentor: chat + live call)
├── Current Affairs
├── Learn (subjects → units → lessons, AI tutor, books, maps, shorts)
├── Prelims
│   ├── GS Practice (PYQs, topic MCQs, news MCQs, NCERT MCQs)
│   ├── CSAT Practice
│   └── My Tests (class tests, test series, PYQ papers)
├── Mains
│   ├── Answer Evaluation
│   └── PYQ Practice (GS1–4, Essay; subject-wise, year-wise)
├── Maps (AI maps)
├── Shorts
├── Optional Subject (select, learn, PYQs)
├── Mistake Notebook & Daily Practice
├── Daily Answer Writing
├── Interview Prep (Personality Test)
├── Community (Doubts, Peer Review)
├── My Progress (Overall | Prelims | Mains)
├── Refer & Earn
├── Subscription & Plans
└── Settings / Help
```
*Navigation items shown to the user are filtered by target (e.g., a Prelims-only user sees Mains items de-emphasised, not hidden).*

---

## 4. Cross-cutting requirements

### 4.1 Accounts and onboarding (P0)
- FR-ACC-1: Sign up with phone OTP and Google. Email optional.
- FR-ACC-2: Onboarding collects: name, **target** (Prelims / Mains / Both), target exam year, preparation level (beginner / intermediate / advanced), daily study hours, language (English / Hindi), optional subject (can be chosen now via the selection guide, F14, or later).
- FR-ACC-3: Target can be changed later; the learning path regenerates (see §6.3) without losing completed progress.
- FR-ACC-4: Consent screen for terms, privacy and AI-usage disclosures (Digital Personal Data Protection Act, 2023).

### 4.2 Subscription, plans and entitlements (P0)
**Plans** (prices inclusive/exclusive of GST **[CONFIRM]**):
| Plan | Price | Effective monthly | Notes |
|---|---|---|---|
| Free | ₹0 | — | Limited access (see below) **[CONFIRM scope]** |
| Premium Monthly | **₹299 / month** | ₹299 | Auto-renew, cancel anytime |
| Premium Yearly | **₹2,499 / year** | about ₹208 | Saves about ₹1,089 (30%) versus 12 monthly payments (₹3,588) |

- FR-SUB-1: **No token system.** Access is controlled by plan entitlements only. The prototype's token balance and 100 free tokens are removed.
- FR-SUB-2: **Free tier = open learning and practice; Premium = AI, depth and rankings.** The principle: everything that is *content to read or practise* is open for free (it drives signups, SEO and trust), and everything that costs us real AI compute, expert evaluation or exclusive depth is Premium. The full list is in section 27.2; every free limit is admin-configurable (FR-SUB-6) and marked **[CONFIRM]**.
  - **Open for free, no limit:** all Learn lessons and subject books (reading), Quick Summaries and Mind Maps, the Optional selection guide, daily current-affairs digest (reading), all PYQ questions with answers and explanations in practice mode, topic-wise GS and CSAT practice, Mains PYQ question bank, Daily Targets, streaks, basic dashboard, mistake notebook (capture and view) and daily practice from own mistakes, basic maps (view and explore), interview practice question bank, community reading, Refer & Earn.
  - **Free with a daily or monthly limit:** Ask YoLearn and in-lesson AI tutor (5 AI messages per day, shared), Shorts (5 per day), news MCQs (5 per day), Mains model answers (5 per month), answer evaluation (2 per month, including the daily writing question), 1 ranked mock test per month, community doubts (3 posts per month).
  - **Premium only:** unlimited AI chat and tutor, AI live call, unlimited answer evaluation and handwritten evaluation, all ranked mocks and test series, full-length timed PYQ papers beyond the free mock, personalised tests and AI variants, AI maps and map quizzes, unlimited Shorts, current-affairs compilations and archive search, mock interviews and DAF question map, optional-subject full content, peer review, PDF downloads, advanced progress analytics.
- FR-SUB-3: **Premium** unlocks: full Learn paths and AI tutor, Ask YoLearn, full PYQ and test access, mock ranking, answer evaluation, mistake notebook and adaptive daily practice, maps, shorts, interview prep, optional subjects, community features, PDF downloads, and AI live call, all within fair-use limits (FR-SUB-6).
- FR-SUB-4: A single server-side **entitlement service** decides access (plan, referral days, promotional grants). The client never decides entitlements.
- FR-SUB-5: Payments via a payment gateway supporting UPI AutoPay, cards and net banking (e.g., Razorpay Subscriptions): checkout, auto-renew, failed-payment retries with grace period (default 3 days), cancel, upgrade monthly to yearly (pro-rated), invoices with GST, refund policy **[CONFIRM]**, and renewal reminders.
- FR-SUB-6: **Fair-use limits** per plan protect against AI cost abuse (for example, daily chat messages, live-call minutes, evaluations per month). Limits are admin-configurable, shown to the user, and never presented as a token balance.
- FR-SUB-7: Optional **free trial** (e.g., 3 or 7 days) **[CONFIRM]**; one trial per verified phone/device.
- FR-SUB-8: Subscription status, renewal date, premium days from referrals, invoices and cancellation live on the Subscription & Plans page.
- FR-SUB-9: Abuse controls: rate limits, account sharing detection (concurrent device limit), phone verification, promo-code and trial abuse checks.
- FR-SUB-10: Legal: terms, auto-renew disclosure and cancellation rules that comply with Indian consumer and RBI recurring-payment requirements **[CONFIRM with counsel]**.

### 4.3 Personalisation engine (P0)
Inputs: target, level, time available, syllabus progress, MCQ accuracy by topic, mains scores, recency. Outputs: next-best lesson, daily targets, revision suggestions, test recommendations. Rules-based first, then model-assisted.

### 4.4 Notifications (P1)
Daily target reminder, streak at risk, new current affairs, evaluation ready, subscription expiring or payment failed. Channels: push (PWA), email, WhatsApp [CONFIRM]. User-configurable quiet hours.

### 4.5 Internationalisation (P0)
English and Hindi UI and content from launch. Content model supports per-language fields. AI replies in the user's chosen language.

### 4.6 Admin and CMS (P0)
Web admin with roles (Admin, Editor, Subject Expert, Reviewer, Support). Manage: syllabus tree, lessons, questions, tests, current-affairs review queue, shorts, map layers, plan limits and fair-use caps, users, feature flags, AI prompt versions. All content has draft → review → published workflow with audit trail.

### 4.7 Analytics (P0)
Event tracking for every key action (view, start, complete, spend, error). Product analytics tool plus warehouse tables for the dashboard. See §20.

---

## 5. Feature F1 — Ask YoLearn (AI mentor)

### 5.1 Purpose
"Ask anything" about UPSC and get a clear, exam-oriented, learning-focused answer from an AI mentor who feels like a high-ranking officer who cleared the exam.

### 5.2 Persona and avatar
- FR-ASK-1: The mentor is a **fictional composite persona** (name, backstory, speaking style, avatar art) representing "a future UPSC high-ranker officer". It must **not** use the name, face or voice of a real person, and must **not** claim to be a real officer or to hold a real rank. A visible label states "AI mentor".
- FR-ASK-2: Persona bible (maintained in the admin as a versioned system prompt): tone (encouraging, direct, disciplined), teaching style (concept → example → exam angle → how to remember), language rules (simple English/Hindi, avoid jargon), things it never does (invent facts, predict exam questions as certain, give medical/legal/political opinions, shame the student).
- FR-ASK-3: Avatar presentation levels: **L1** static illustrated avatar with typing animation (launch); **L2** voice with lip-sync animation (later release); **L3** real-time video avatar (later, optional). **[CONFIRM level]**

### 5.3 User stories
- As an aspirant, I ask a doubt in English or Hindi and get a structured answer with a memory hook and exam angle.
- As an aspirant, I ask follow-up questions and the mentor remembers the conversation.
- As an aspirant, I ask the mentor to explain a topic from my current lesson, quiz me, or review my study plan.

### 5.4 Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-ASK-4 | Chat UI with streaming responses, suggested prompts (explain a concept, prep strategy, study topics), conversation history, new chat, delete chat | P0 |
| FR-ASK-5 | Answers use **retrieval over our own content** (lessons, notes, PYQs, current affairs) and show **sources** (lesson/PYQ/CA links). If retrieval confidence is low, the mentor says so and gives a general answer clearly labelled | P0 |
| FR-ASK-6 | Answer format templates by intent: *Concept* (definition, features, example, exam angle, hook), *Compare*, *Mains-style* (intro, body, conclusion), *Prelims-style* (facts, traps), *Strategy* | P0 |
| FR-ASK-7 | Scope guard: UPSC-related topics only; politely redirect off-topic or harmful requests | P0 |
| FR-ASK-8 | Context-aware entry points: "Ask about this" from a lesson, MCQ, PYQ, news item or map feature passes that context | P0 |
| FR-ASK-9 | **AI Live Call**: real-time voice conversation (speech-to-text, LLM, text-to-speech) with interrupt handling, mute, timer and transcript saved to history; cost per session; max duration | P1 |
| FR-ASK-10 | Save answer as a note, bookmark, thumbs up/down with reason, "report wrong answer" | P0 |
| FR-ASK-11 | Image input: photo of a printed question or handwritten doubt (OCR + LLM) | P1 |
| FR-ASK-12 | Memory: preferences (language, level, target) and weak topics injected into the prompt. User can view and clear memory | P1 |
| FR-ASK-13 | Daily/monthly fair-use limits per plan to control cost | P0 |

### 5.5 AI requirements
- LLM via a backend gateway (Claude API). No API keys in the browser.
- RAG: chunk and embed lessons, notes, PYQs, solutions and current affairs with syllabus tags; hybrid (keyword + vector) retrieval; reranking; citation return.
- Guardrails: prompt-injection filtering on retrieved text and user input; PII redaction in logs; refusal policy; toxicity filter.
- Evaluation: a fixed "golden set" of ≥ 300 UPSC questions with expert answers; run on every prompt/model change; track factual accuracy, citation correctness, tone, refusal behaviour.
- Cost controls: model routing (small model for simple FAQs, larger for reasoning), response caching for repeated questions, max output length per intent.

### 5.6 Acceptance criteria
- A question about a topic present in the content returns an answer with at least one valid citation in ≥ 90% of golden-set cases.
- Off-topic requests are declined in ≥ 95% of test cases.
- First token latency ≤ 2 s (p95); full answer ≤ 12 s (p95) for chat.
- Usage is counted once per answered question for fair-use limits, and not counted on failure.

---

## 6. Feature F2 — Learn (structured syllabus with AI tutor)

### 6.1 Purpose
A guided, structured learning path through the entire UPSC syllabus, where each topic is taught from "subject books" and supported by an AI tutor.

### 6.2 Content model
```
Subject (18 at launch, grouped)  →  Unit (chapter)  →  Lesson (topic, 5–20 min)  →  Blocks
Lesson blocks: text, image/diagram, table, callout (Common Mistake, Memory Hook, Exam Angle), key terms, map reference, short video reference, PYQ reference
Unit also has: Practice Sheets (MCQs), Mains practice questions, Quick Summary, Mind Map, downloadable PDF (paid)
Book: a Subject presented as a "handbook" with chapters = units
```
Subject groups (as in prototype):
- Economy, Polity & Governance: Indian Polity, Economy, International Relations, Social Issues & Schemes, Governance, Internal Security
- Geography, Environment & Science: Environment & Ecology, Indian Geography, Physical Geography, Science & Technology, World Geography, Disaster Management
- History & Culture: Ancient, Medieval, Modern, Art & Culture, World History
- Society & Ethics: Ethics (and Indian Society)

Each subject and unit carries tags: `paper` (Prelims GS, CSAT, Mains GS1/2/3/4, Essay), `syllabus_topic_ids`, `depth` (basic / standard / advanced).

### 6.3 Path structure by target
| Target | Learning path behaviour |
|---|---|
| **Prelims** | Fact-dense lessons, "Common Mistake / Trap" callouts, per-unit MCQ practice sheets, PYQ-first revision, CSAT track (quant, reasoning, comprehension) as a parallel path |
| **Mains** | Analytical lessons with keywords/dimensions, per-unit answer-writing prompts, GS1–4 and Essay tracks, ethics case studies, evaluation tasks after each unit |
| **Both** | Single integrated path: each unit shows the Prelims layer and Mains layer; interleaves MCQ sheets with answer-writing; shared topics are taught once |

- FR-LRN-1: At onboarding and on target change, generate the user's **path** (ordered units) from a rules table: subject priority, order, and which blocks are shown. Completed lessons carry over.
- FR-LRN-2: Users can reorder or skip units (with a warning) and pick a "start from" level.
- FR-LRN-3: The next lesson is always highlighted ("Start"), as in the prototype; lessons and practice sheets appear in order on a vertical path.
- FR-LRN-4: Adaptive nudges: weak MCQ topics add revision lessons; strong topics can be compressed.

### 6.4 Lesson experience (P0)
- FR-LRN-5: Lesson page with structured content, estimated time, "Mark complete", previous/next, bookmark, highlights and personal notes.
- FR-LRN-6: **AI Tutor Chat** and **AI Live Call** available on every topic (bottom bar). The tutor receives the lesson text, unit, subject and user level as context and can: explain simply, give examples, quiz the user, test understanding with 3 questions, and suggest what to read next.
- FR-LRN-7: **Open Book** drawer on the subject path: chapters listing with *Quick Summary*, *Chapter Mind Map*, *Self Assessment Quiz* and *PYQ* actions per chapter.
- FR-LRN-8: Per-lesson micro-quiz (3–5 MCQs) gating "complete" optionally; results feed the dashboard.
- FR-LRN-9: Download unit PDF is a premium feature (entitlement check).
- FR-LRN-10: Offline reading of downloaded lessons (PWA cache) **[P2]**.

### 6.5 Content sourcing — critical
"All subject books" cannot be copied from published books. Allowed approaches (choose per subject) **[CONFIRM]**:
1. **Original content** written by in-house subject experts/ex-aspirants, editorially reviewed (recommended default).
2. **Licensed content** from publishers with written agreements.
3. **Government/public sources** (e.g., NCERT, official reports, PIB) used under their reuse terms, with attribution and legal review.
4. **AI-assisted drafting** from the above, always reviewed by a subject expert before publishing.
Each lesson stores `source_type`, `author`, `reviewer`, `last_reviewed_at`, and `license`. Content older than a set review period is flagged.

### 6.6 Acceptance criteria
- A user switching target from Prelims to Both sees a regenerated path within 2 s with prior completion preserved.
- Every lesson has ≥ 1 syllabus tag and ≥ 3 practice questions linked before it can be published.
- AI tutor answers for a lesson cite that lesson at least once in ≥ 90% of test cases.

---

## 7. Feature F3 — PYQs, tests and answer evaluation

### 7.1 Exam structure the product must mirror
*(Verify against the latest UPSC notification before build; keep all numbers configurable.)*
| Stage | Paper | Format |
|---|---|---|
| Prelims | **GS Paper I** | 100 MCQs, 200 marks (2 per question), 2 hours, negative marking of one-third |
| Prelims | **CSAT Paper II** | 80 MCQs, 200 marks (2.5 per question), 2 hours, qualifying (33%), negative marking of one-third |
| Mains | **Essay** | Two essays, 250 marks, 3 hours |
| Mains | **GS Paper I–IV** | 250 marks each, 3 hours, 10-mark (~150 words) and 15-mark (~250 words) questions |
| Mains | **Optional Paper I & II** | 250 marks each, 3 hours each; covered by F14 (section 18) |
| Mains | Qualifying language papers A & B | Out of scope for now |

### 7.2 Data requirements
- FR-PYQ-1: **Prelims PYQs**: every GS Paper I and CSAT Paper II question for available years, with: year, paper, question number, text (English + Hindi if available), options, official answer key, **topic tags** (subject → unit → topic), difficulty, type (statement-based, match, assertion-reason, etc.), concept explanation, trap, memory hook, link to related lesson.
- FR-PYQ-2: **Mains PYQs**: GS1–4 and Essay questions by year, with: marks, word limit, directive word (discuss, examine, critically analyse…), subject/topic tags, **key points / model answer** authored by experts, related lesson and current-affairs links.
- FR-PYQ-3: Data quality: double-entry verification, answer-key reconciliation against UPSC's published key, change log. Hindi translation reviewed.
- FR-PYQ-4: Copyright/legal review of reproducing question papers and answer keys **[CONFIRM legal]**.

### 7.3 Prelims experience
- FR-PYQ-5: **GS Practice hub** with four sets: PYQs, topic MCQs, news MCQs, NCERT/textbook MCQs; "Important Topics" (most repeated topics from PYQ analysis) and "Past Trends".
- FR-PYQ-6: Filter PYQs by **year-wise** and **subject-wise/topic-wise**; practice mode (instant feedback with explanation, trap, memory hook, how other users answered) and **exam mode**.
- FR-PYQ-7: **Full-length PYQ test** in exam conditions: same question count, timer, negative marking, OMR-style palette (answered / marked / unanswered), auto-submit, result with score, accuracy, section/topic analysis, time per question, and review.
- FR-PYQ-8: **CSAT Practice**: topic list (quantitative aptitude, logical reasoning, comprehension, decision making), CSAT PYQs, timed sets, qualifying-score indicator.
- FR-PYQ-9: **My Tests**: Class Tests and Test Series tabs, filters (subject, attempted/not, type), sorting, reattempt, past attempt scores.
- FR-PYQ-10: Bookmarks, "mark for review", notes on a question, and an auto-built **mistake notebook** with spaced repetition (see F8, §12).

### 7.4 Mains experience
- FR-PYQ-11: **Mains PYQ Practice** page: paper tabs (GS1, GS2, GS3, GS4, Essay), filters (subject, year, marks), question cards with **Model Answer** (side panel with introduction, key points, diagram/flowchart where useful, conclusion, downloadable) and **Evaluate Answer**.
- FR-PYQ-12: Model answers are expert-authored or AI-drafted and expert-approved; each shows reviewer and date.

### 7.5 Answer Evaluator (P0)
Purpose: instant, rubric-based feedback on Mains answers.
- FR-EVAL-1: Inputs: typed text, **handwritten upload** (photo/PDF, 1–N pages, OCR with preview and correction) (later release), question picked from PYQs/practice bank or custom question.
- FR-EVAL-2: Output within 60 seconds (target): **marks out of question marks**, rubric breakdown (content & relevance, structure, analysis/multi-dimensionality, examples/data, language & presentation, word-limit adherence), strengths, specific improvements, missed keywords/dimensions, a **model answer outline** and optional rewrite of the introduction/conclusion.
- FR-EVAL-3: Rubrics are per paper/directive word and stored in admin (versioned). Marking is **calibrated**: a sample of evaluations is double-marked by human experts monthly; track AI–human score gap (target mean absolute difference ≤ 1.0 mark out of 10).
- FR-EVAL-4: Evaluations are saved; users can compare attempts over time and see improvement trends (score, structure, keyword coverage).
- FR-EVAL-5: Essay evaluation: theme, structure, balance of dimensions, flow, conclusion; 1000–1200 words.
- FR-EVAL-6: Disclaimer: AI-estimated marks are guidance, not UPSC marks.
- FR-EVAL-7: Evaluations are included in the subscription within a fair-use limit (default 60 per month **[CONFIRM]**); failed evaluations are not counted.
- FR-EVAL-8: Privacy: uploaded answer images are stored encrypted, auto-deleted after a set period (default 90 days) unless the user keeps them.

### 7.6 Acceptance criteria
- A full-length Prelims PYQ paper renders 100 questions, enforces a 2-hour timer, applies negative marking exactly and stores per-question time.
- Evaluation returns a structured result matching the JSON schema in ≥ 99% of calls (schema-validated, with retry).
- Every Mains PYQ is tagged to ≥ 1 subject and ≥ 1 syllabus topic and has a reviewed model answer before publish.

---

## 8. Feature F4 — Current Affairs and ingestion pipeline

### 8.1 Product requirements
- FR-CA-1: **Daily News Analysis** list: article cards with GS paper tags (e.g., GS 2 · Governance), *Prelims* and *Editorial* badges, headline, short summary, source; filters by subject and type; date navigation and calendar progress.
- FR-CA-2: Article detail: structured summary (what happened, background, key terms, why in news, UPSC relevance by paper, possible questions), linked static lessons, linked PYQs, map pins, optional AI summary (tokens).
- FR-CA-3: **Practice tab**: daily MCQs generated from the day's articles, and weekly/monthly tests.
- FR-CA-4: **Compilations**: weekly, monthly, and topic-wise (e.g., Economy, Environment); search across archive; downloadable PDFs (paid).
- FR-CA-5: Daily progress calendar showing days studied.
- FR-CA-6: Notifications for the daily digest.

### 8.2 Ingestion pipeline (P0)
```
Sources → Fetch → Clean/Extract → Deduplicate/Cluster → Classify (GS paper, subject, syllabus topic, relevance score)
→ Summarise & structure (LLM) → Generate MCQs (LLM) → Safety/fact checks → Editor review queue → Publish → Index for search & RAG → Analytics
```
| Stage | Requirement |
|---|---|
| Sources | Official/government feeds (PIB, ministries, RBI, SEBI, Parliament, ISRO, etc.), reports and index releases, plus newspapers/editorials **only under licence or via headlines + our own original summary with link-out** **[CONFIRM licensing]** |
| Fetch | Scheduler (every 15–30 min), RSS/API/crawler adapters with per-source config, politeness (robots.txt, rate limits), retries, failure alerts |
| Extract | Boilerplate removal, title/date/author, language detection, images optional |
| Dedupe | Near-duplicate detection via embeddings + URL canonicalisation; cluster articles about the same event into one **story** |
| Classify | Multi-label model: GS paper (GS1–4), subject, syllabus topic; **UPSC relevance score**; reject sports/entertainment/crime noise unless relevant |
| Summarise | LLM generates structured summary using a fixed schema; must **not copy** source text (originality check, max overlap threshold) |
| MCQs | 3–5 MCQs per important story with options, answer, explanation, trap; difficulty tag |
| Checks | Fact-check against source text (entailment check), date/number consistency, banned-content filter |
| Review | Editor queue with side-by-side source vs. summary, approve/edit/reject, SLA (publish daily digest by 7:00 IST) |
| Publish | Versioned, with corrections history |
| Observability | Metrics: items ingested, deduped, rejected, approval rate, time-to-publish, cost per story; alerting on source failures |

- FR-CA-7: Editors can add manual stories and "Editorial of the day" analysis.
- FR-CA-8: Every story links to syllabus topics so it surfaces inside relevant Learn units ("In the news").
- FR-CA-9: Retention: all stories archived and searchable for ≥ 3 years.

### 8.3 Acceptance criteria
- The daily digest of ≥ 15 reviewed stories is published by 7:00 IST on ≥ 95% of days.
- Duplicate stories < 3% in the digest; summaries pass the originality threshold in 100% of published stories.
- Editorial rejection reasons are captured and fed back to improve the classifier.

---

## 9. Feature F5 — AI Maps with AI tutor

### 9.1 Purpose
Make geography, history, environment and current affairs spatial: explore maps, tap features, and ask the AI tutor about them.

### 9.2 Requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-MAP-1 | Interactive maps: **India (political + physical)**, **World**, and **thematic layers**: rivers and basins, mountains and passes, national parks / sanctuaries / biosphere reserves / Ramsar sites, tiger reserves, ports, dams, minerals and industries, soil/climate zones, historical sites and empires over time, trade routes, strategic locations | P0 |
| FR-MAP-2 | Layer toggles, search, zoom, labels in English/Hindi, legend | P0 |
| FR-MAP-3 | Tap a feature → card with key facts, linked lesson, linked PYQs, and **"Ask AI tutor about this"** (context passed in) | P0 |
| FR-MAP-4 | **Current-affairs pins**: places in the news today/this week appear on the map and link to articles | P1 |
| FR-MAP-5 | **Map quiz mode**: "locate on the map", "identify the highlighted feature", "match the sequence along a river/route"; PYQ map-based questions; scoring and progress | P0 |
| FR-MAP-6 | **AI-generated map views**: user asks "show rivers that flow into the Bay of Bengal" or "show Ramsar sites in India" and the system returns a filtered map plus explanation (LLM translates intent to a structured layer query; never invents geometry) | P1 |
| FR-MAP-7 | Timeline slider for historical maps (e.g., Mauryan → Gupta → Mughal extent) | P1 |
| FR-MAP-8 | Route/line drawing (e.g., a river's course) and distance/area facts from data | P2 |
| FR-MAP-9 | Offline-friendly tiles for key maps | P2 |

### 9.3 Data and legal
- Geometry stored in PostGIS; sources: Survey of India / government open data where permitted, OpenStreetMap (ODbL attribution), Natural Earth. Every layer records source and licence.
- **Legal requirement:** India's external boundaries must be shown as officially depicted by the Government of India; maps get a legal/geo review before launch **[CONFIRM]**.
- The AI selects and explains layers; it never generates geometry or coordinates freehand.

### 9.4 Tech notes
MapLibre GL JS with vector tiles (self-hosted or a map provider), GeoJSON for small layers, tile pipeline for larger ones.

### 9.5 Acceptance criteria
- Map loads in < 3 s on a mid-range phone on 4G; layers toggle in < 300 ms.
- ≥ 90% of "show me …" AI map requests in the test set return the correct layer filter.

---

## 10. Feature F6 — Subject-wise short videos (Shorts)

### 10.1 Purpose
Quick, memorable revision in 30–90 second vertical videos, organised by subject and topic.

### 10.2 Requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-VID-1 | Vertical swipe feed filtered by **subject → unit → topic**, plus "For you" feed based on weak topics and target | P0 |
| FR-VID-2 | Each short: title, topic tags, duration, captions (English/Hindi), key takeaway, "Related lesson", "Practice 3 MCQs", "Ask AI tutor" | P0 |
| FR-VID-3 | Types: concept explainer, memory hook/mnemonic, PYQ breakdown, map walkthrough, current-affairs in 60 seconds, common mistakes | P0 |
| FR-VID-4 | Like, save, share, playback speed, auto-next, resume | P0 |
| FR-VID-5 | Watch history and progress counted in the dashboard (optional completion credit) | P1 |
| FR-VID-6 | Admin: upload or generate, tag, schedule, review/approve, retire | P0 |
| FR-VID-7 | Creation pipeline: script from lesson (LLM) → expert review → voice (TTS or recorded) → visuals/avatar → captions → QA → publish. AI avatar videos clearly labelled | P1 |

### 10.3 Tech notes
Video hosting/transcoding via a streaming service (HLS adaptive bitrate) with CDN; thumbnails; captions as WebVTT; analytics for watch time and drop-off.

### 10.4 Acceptance criteria
- Start-up time < 2 s on 4G; no re-buffering > 1 s in p95.
- 100% of published shorts have topic tags, captions and a reviewer.

---

## 11. Feature F7 — Progress dashboard

### 11.1 Views
Tabs: **Overall**, **Prelims**, **Mains** (shown according to target; all remain accessible).

### 11.2 Metrics
**Overall:** streak, active days calendar, study time (daily/weekly), daily-target completion, syllabus coverage %, AI usage, goal vs. actual.

**Prelims:** MCQs attempted, accuracy overall and by subject/topic, **topic heatmap** (strong/weak/untouched), PYQ coverage, mock test scores and trend, time per question, negative-marking loss, CSAT accuracy vs. the 33% qualifying mark, revision due.

**Mains:** answers written/evaluated, average marks by paper and subject, score trend, rubric trend (structure, content, examples), word-limit adherence, keyword/dimension coverage, essay scores, PYQ coverage.

**Learning:** lessons completed per subject/unit, current position on the path, shorts watched, maps explored, AI tutor sessions.

- FR-DASH-1: All metrics computed from event data; each chart links to an action (e.g., weak topic → "Revise now").
- FR-DASH-2: **Weak-area engine**: rank topics by (error rate × syllabus weight × recency); recommend next 3 actions.
- FR-DASH-3: Weekly progress report (in-app + optional email) with wins, gaps and suggested plan.
- FR-DASH-4: Date range filters; export (PDF/CSV) as a paid feature **[CONFIRM]**.
- FR-DASH-5: "Readiness" indicators are descriptive (coverage, accuracy), **not** rank predictions, with a clear disclaimer.
- FR-DASH-6: Privacy: user data visible only to the user; no public leaderboards by default.

### 11.3 Acceptance criteria
- Dashboard loads in < 2 s (p95) with 12 months of data (use pre-aggregated tables).
- Metrics match raw event counts (daily reconciliation test).

---

## 12. Feature F8 — Mistake Analysis and Adaptive Daily Practice

### 12.1 Purpose
Turn every mistake into a targeted next step. The system captures and analyses mistakes, then **feeds the right questions back into tests and a daily practice set** so weak areas are fixed through repetition, not hope.

### 12.2 User stories
- As an aspirant, I see *why* I lost marks (knowledge gap, trap, careless error, time pressure), not just that I did.
- As an aspirant, I get a short daily practice set that revises my past mistakes at the right time.
- As an aspirant, I can generate a test made from my weak topics and past mistakes.
- As a Mains aspirant, my weak rubric areas (e.g., no examples, weak conclusion) shape my daily writing prompts.

### 12.3 Mistake capture
- FR-MIS-1: Every **wrong, skipped, slow (> 1.5× topic median time) or guessed** question creates or updates a `Mistake` record. Sources: GS/CSAT practice, PYQs, tests, lesson micro-quizzes, news MCQs, daily practice.
- FR-MIS-2: Each record stores: question, chosen option, correct option, topic path, paper, time taken, confidence flag (optional "I guessed" toggle), attempt count, source, and date.
- FR-MIS-3: **Mistake type classification** (auto, user can override):
  | Type | Detection signal |
  |---|---|
  | Knowledge gap | Wrong with high confidence on a topic with low lesson coverage |
  | Concept confusion | Chose the known "trap" option; or confuses two related concepts |
  | Elimination / statement error | Statement-based question where one statement was misjudged (e.g., words like "only", "always") |
  | Careless / misread | Fast wrong answer on a topic the user usually gets right |
  | Time pressure | Wrong or skipped late in a timed test |
  | Guess | User flagged guess, or very fast and random |
- FR-MIS-4: For Mains, rubric scores from the evaluator create **weakness tags** (missing keywords, no examples, weak intro/conclusion, off-topic, over/under word limit, missing dimensions).

### 12.4 Mistake Notebook
- FR-MIS-5: A notebook screen lists mistakes with filters: subject, topic, paper, mistake type, status (**Open → Revising → Mastered**), date.
- FR-MIS-6: Each entry shows the question, the user's answer, the explanation, trap and memory hook, a linked lesson, a personal note field, and "Ask AI tutor about this".
- FR-MIS-7: **Spaced revision**: a mistake is rescheduled at increasing intervals (default 1 → 3 → 7 → 21 days). Two correct answers in a row at the scheduled interval move it to *Mastered*; a wrong answer resets the interval.
- FR-MIS-8: Insights panel: top weak topics, most common mistake types, "patterns" in plain language (e.g., "You often lose marks on statement-based questions containing 'only'"), and one suggested action.

### 12.5 Feeding mistakes into daily practice
- FR-MIS-9: **Daily Practice** is a short set (default 10–15 questions, ~15 min) shown on Home and in Daily Targets. Composition (configurable):
  | Share | Source |
  |---|---|
  | 40% | Mistakes **due today** (spaced revision) |
  | 30% | New questions from the user's weakest topics |
  | 20% | Questions from the current learning path / today's current affairs |
  | 10% | Challenge questions from strong topics (maintains confidence) |
- FR-MIS-10: Target-aware: Prelims users get MCQs (plus CSAT mix on set days); Mains users get one **retry prompt** targeting their weakest rubric area; Both users get a blend.
- FR-MIS-11: Completing the daily set updates the streak and daily target. Reviewing own mistakes is included in the free tier; AI-generated variants are premium.
- FR-MIS-12: The set is generated server-side once per day (and on demand), cached, and resumable.

### 12.6 Feeding mistakes into tests
- FR-MIS-13: **Personalised Test** generator: user chooses size (10 / 25 / 50), scope (all weak topics, one subject, or "my mistakes only"), and timer. The server builds it from mistakes and weak-topic questions with no repeats from the last N attempts.
- FR-MIS-14: Standard tests can include an optional **"Revision block"** (e.g., 20% of questions from the user's mistakes), clearly labelled and **excluded from ranking** (see F9) so ranked tests stay identical for all users.
- FR-MIS-15: **Similar-question variants:** when the bank has no fresh question for a weak concept, the system may serve an **AI-generated variant** only from a pool that has passed expert review; variants are labelled "AI-generated, reviewed". Unreviewed variants are never shown.
- FR-MIS-16: After each test, the result screen groups mistakes by type and offers "Add all to notebook" (auto by default) and "Practice these now".

### 12.7 Data
`Mistake(id, user, question, source, attempt_id, chosen, correct, topic_id, time_ms, flags, type, status, ease, next_review_at, review_count, created_at)`, `PracticeSession(id, user, date, items, completed_at)`, `WeaknessScore(user, topic_id, score, updated_at)`.
Weakness score = error rate × syllabus weight × recency decay, recalculated after each attempt.

### 12.8 Acceptance criteria
- A wrong answer appears in the notebook within 1 s and is scheduled for review automatically.
- Daily set generation takes < 1 s p95 and never contains duplicates within a set.
- Users who complete ≥ 5 daily sets show a measurable accuracy gain on previously-missed topics (tracked in analytics; target +15% relative).
- Ranked tests contain no revision-block or variant questions.

---

## 13. Feature F9 — Mock Test Ranking

### 13.1 Purpose
Give aspirants an honest view of where they stand relative to other serious aspirants, to motivate and calibrate preparation.

### 13.2 Requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-RANK-1 | **Ranked test series**: scheduled mocks (e.g., weekly GS mock, monthly full-length, CSAT mock) with an open **window** (start/end), same paper for everyone, one ranked attempt per user | P0 |
| FR-RANK-2 | After the window closes, results show: **score, all-India rank, percentile, accuracy, attempt rate, time analysis**, and comparison with average and topper | P0 |
| FR-RANK-3 | **Topic/section analysis** versus cohort average ("You are 18% below average in Environment") | P0 |
| FR-RANK-4 | **Score distribution** chart with the user's position; trend of rank/percentile across tests | P0 |
| FR-RANK-5 | **Leaderboard**: top 10/50/100 shown by **nickname only**; the user's own rank always visible privately. Joining the public leaderboard is **opt-in** | P1 |
| FR-RANK-6 | **Cohort filters**: all users, same target year, same language, same level | P1 |
| FR-RANK-7 | **Estimated cutoff indicator**: clearly labelled "indicative, based on previous UPSC cutoffs and our cohort", never official | P1 |
| FR-RANK-8 | CSAT mock shows the 33% qualifying marker | P0 |
| FR-RANK-9 | Re-attempts after the window are **practice mode** with no rank; solutions and discussion unlock after the window closes | P0 |
| FR-RANK-10 | Result notification and shareable score card (no personal data beyond nickname) | P2 |

### 13.3 Ranking rules
- Score = correct × marks − wrong × negative marks (exam-faithful).
- Tie-break order: higher accuracy → fewer wrong answers → shorter time.
- Percentile = share of ranked participants scoring below the user.
- Only **first complete submissions inside the window** are ranked.
- **Minimum participants** for a stable rank: until a test has ≥ N participants **[CONFIRM N, e.g., 100]**, show percentile band and a "provisional" label instead of an exact rank. Early cohorts can be seeded through pilot users.

### 13.4 Fairness and integrity
- Server-authoritative timer; answers saved continuously; one active session per user per test.
- Randomise question and option order per user (answers mapped server-side).
- Detect and warn on tab switching/copy attempts; flag (not auto-ban) suspicious patterns (impossible speed, identical answer patterns across accounts).
- Duplicate-account checks (phone, device, payment) so rankings are not gamed.
- Revision-block and variant questions (F8) never appear in ranked tests.

### 13.5 Technical notes
- Ranking via a **batch job at window close** plus a live provisional estimate; leaderboard in Redis sorted sets; percentile from a score histogram; results persisted in Postgres.
- Load profile: bursty at window start; pre-warm and queue; target 5k concurrent test-takers.

### 13.6 Acceptance criteria
- Ranks are identical on recomputation and match an independent offline script on a 10k-attempt sample.
- Results are published within 15 minutes of window close.
- No ranked attempt can be submitted twice or after the window.

---

## 14. Feature F10 — Interview Preparation (Personality Test)

### 14.1 Purpose
Help candidates who clear Mains practice for the UPSC Personality Test (interview; **275 marks** — verify with the latest notification) with realistic mock interviews led by the AI mentor panel and actionable feedback.

### 14.2 User stories
- As a candidate, I fill my DAF (Detailed Application Form) details and get a map of the questions the board is likely to ask from it.
- As a candidate, I run a mock interview by voice with a panel and receive a detailed feedback report.
- As a candidate, I practise specific categories (hometown, hobbies, optional subject, work experience, current affairs, ethical dilemmas).

### 14.3 Requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-INT-1 | **DAF profile builder**: education, hometown/state/district, hobbies, work experience, optional subject, service/cadre preferences, achievements, languages | P0 |
| FR-INT-2 | **Question map**: from the DAF, generate a categorised, prioritised list of likely questions, each with "how to prepare" tips and a link to a fact sheet (e.g., hometown facts, hobby depth, current affairs for the state) | P0 |
| FR-INT-3 | **Practice bank**: categorised interview questions with sample answer frameworks (not scripts) for common prompts like "introduce yourself", motivation, strengths/weaknesses, opinion questions, situational and ethical dilemmas | P0 |
| FR-INT-4 | **Mock interview (voice)**: AI panel of a chairperson and 2–3 members (fictional personas, distinct styles), 20–30 minutes, real-time speech in/out, adaptive follow-up questions that probe the user's previous answer and DAF | P0 |
| FR-INT-5 | Modes: *Rapid-fire (10 min)*, *DAF deep-dive*, *Current affairs round*, *Ethical/situational round*, *Full mock (30 min)* | P0 |
| FR-INT-6 | **Difficulty setting**: friendly, standard, tough (pressure and probing) | P1 |
| FR-INT-7 | **Feedback report** after each mock (see 14.4) with transcript, highlights, and an action plan | P0 |
| FR-INT-8 | **Video mode** (optional, consent-based): camera feedback on posture, eye contact and expressions; processed on-device where possible | P2 |
| FR-INT-9 | **Progress**: scores over mocks, filler-word and pace trends, topics to improve | P1 |
| FR-INT-10 | **Human mentor review** add-on (book a session with an experienced mentor/ex-candidate, or have a recorded mock reviewed) | P2 **[CONFIRM]** |
| FR-INT-11 | Recordings are **opt-in**, encrypted, user-deletable, and auto-deleted after a set period (default 30 days) | P0 |

### 14.4 Feedback report
Dimensions (rubric stored in admin and versioned): **content accuracy**, **clarity and structure**, **balance and neutrality** on sensitive issues, **depth on DAF items**, **ethics and integrity of reasoning**, **communication** (pace, pauses, filler words, voice clarity), **confidence**, **language**, **time management**, **consistency with DAF**. Output: band per dimension (not claimed as UPSC marks), 3 strengths, 3 priorities, improved sample phrasing for weak answers, follow-up questions the user should prepare, and a 7-day practice plan.

### 14.5 Safety and ethics
- Panel members are **fictional**; no likeness or name of any real board member.
- The panel stays neutral: it does not express political opinions; it tests the candidate's reasoning.
- Sensitive-topic handling policy and an on-screen reminder that this is AI practice.
- Voice and video are used only for the session unless the user opts to save them.

### 14.6 Technical notes
Real-time voice pipeline (STT → LLM → TTS) with barge-in handling, < 1.5 s turn latency target; session state machine (question plan, follow-ups, time budget); transcripts stored; audio analysis for pace and fillers.

### 14.7 Access and limits
Interview prep is a Premium feature. Voice mocks are the costliest AI usage, so a monthly fair-use limit applies (default 8 mock interviews per month **[CONFIRM]**). The practice bank and a sample question map are visible on the free tier.

### 14.8 Acceptance criteria
- A full mock completes without manual intervention and produces a report within 2 minutes of ending.
- ≥ 90% of follow-up questions in test sessions reference the user's earlier answer or DAF.
- Users can delete a recording and transcript and it is removed from storage within 24 hours.

---

## 15. Feature F11 — Daily Answer Writing Habit

### 15.1 Purpose
Build the Mains skill that most aspirants neglect: writing under time, every day, with fast feedback.

### 15.2 Requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-DAW-1 | **Daily question** appears on Home and Daily Targets: one Mains question per day, rotating GS1–4 by weekday, with an **Essay** every week; difficulty and marks (10 / 15) match the user's level | P0 |
| FR-DAW-2 | **Smart selection**: balances syllabus coverage, the user's weak rubric areas (from F8), current-affairs relevance and PYQ-style questions | P0 |
| FR-DAW-3 | **Timed writing mode**: timer (about 7 min for 10 marks, 12 min for 15 marks), word counter, distraction-free editor; typed answer | P0 |
| FR-DAW-4 | **Handwriting mode**: write on paper within the timer, then upload photos (OCR with correction step) | P1 |
| FR-DAW-5 | **Instant evaluation** using the answer evaluator (F3): marks, rubric breakdown, improvements, model answer; a **first daily evaluation is free** to build the habit, further ones count against the monthly fair-use evaluation limit | P0 |
| FR-DAW-6 | **Streak** with calendar, **streak freeze** (limited per month) and gentle reminders at the user's chosen time | P0 |
| FR-DAW-7 | **Weekly review**: marks trend, best/worst rubric areas, most-missed keywords, one writing goal for next week | P0 |
| FR-DAW-8 | **30-day challenge** with milestones and badges | P1 |
| FR-DAW-9 | **Share for peer review** (F12) in one tap after submitting | P1 |
| FR-DAW-10 | **Answer library**: all past answers, versions, scores; compare two attempts of the same question | P1 |
| FR-DAW-11 | **Prompts and frameworks**: quick intro/conclusion templates, dimension checklist (social, economic, political, ethical, environmental), keyword suggestions after submission | P1 |

### 15.3 Metrics
Daily answer rate, 7- and 30-day streak distribution, average marks trend per paper, share of users with ≥ 4 answers/week.

### 15.4 Acceptance criteria
- A user can finish the loop *see question → write → submit → see evaluation* in under 15 minutes of active time.
- The daily question is generated or selected once per user per day and is stable across devices.
- Streak calculation respects the user's time zone and freezes correctly.

---

## 16. Feature F12 — Community Doubts and Peer Answer Review

### 16.1 Purpose
Let aspirants learn from each other while keeping quality and safety high.

### 16.2 Community doubts (P1)
- FR-COM-1: Post a doubt with title, details, optional image, and tags (subject/topic/lesson/question).
- FR-COM-2: Before posting, the system suggests **similar existing doubts** (semantic search) to reduce duplicates.
- FR-COM-3: An **AI draft answer** (labelled "AI") is posted immediately; the community can add answers, upvote, comment, and the asker can mark an **accepted answer**.
- FR-COM-4: **Verified badge** for answers approved by a subject expert/moderator; unverified peer answers are labelled "Community answer".
- FR-COM-5: Follow topics, get notified on answers, bookmark threads, search and filter (subject, unanswered, verified).
- FR-COM-6: Identity is a **pseudonymous handle**; no direct messages (reduces harassment risk).

### 16.3 Peer answer review (P1)
- FR-COM-7: A user can **opt in to share** a Mains answer anonymously for peer review (from the answer library or right after the daily answer).
- FR-COM-8: The system assigns **2–3 reviewers** matched by paper and level; reviewers see the question and answer only (no identity).
- FR-COM-9: Reviewers fill a **structured rubric form** (content, structure, examples, language, overall marks) plus written comments and "one thing to improve".
- FR-COM-10: **Give-to-get**: reviewing answers earns **review credits**; a user needs credits to receive peer reviews. Reviews also earn reputation points and badges. Reviews do not earn cash or premium days **[CONFIRM]**.
- FR-COM-11: Authors rate each review (helpful / not helpful); low-quality reviewers lose eligibility; reviews are compared against AI scores to flag outliers.
- FR-COM-12: Reviewer eligibility: must have completed ≥ N own evaluations and passed a short calibration exercise.
- FR-COM-13: The author sees the AI evaluation next to peer reviews and can compare.

### 16.4 Reputation and rewards
Points for accepted answers, helpful reviews, verified answers; levels and badges; reputation never converts to cash. Anti-gaming: caps per day, reciprocal-voting detection.

### 16.5 Moderation and safety (P0 for launch of this feature)
- Automated checks: spam, toxicity, personal information, advertising, competitor links, off-topic, copyrighted material (e.g., pasted paid-coaching notes).
- Report button, moderator console with queues, actions (remove, warn, suspend), appeals, audit log.
- Community guidelines shown at first use.
- Compliance: obligations of an online intermediary in India (grievance officer, takedown timelines) **[CONFIRM with counsel]**.
- Minors: age gate consistent with the privacy policy.

### 16.6 Acceptance criteria
- AI draft answer appears within 10 s of posting; median human answer time tracked.
- ≥ 95% of reported content is reviewed within 24 hours.
- Every peer review submission contains all rubric fields; reviewer identity is never exposed to the author and vice versa.

---

## 17. Feature F13 — Referral Program (Earn Premium Days)

### 17.1 Purpose
Grow through word of mouth by rewarding users with **premium days** (free access to premium benefits for a time) when friends join and become active, within the caps in 17.2.

### 17.2 Mechanics (defaults are configurable **[CONFIRM values]**)
| Item | Default |
|---|---|
| Referral link/code | Unique per user, shareable by WhatsApp, copy link, QR |
| Friend (referee) reward | +7 days of Premium, one time, on signup with a valid code (free-tier users; not stackable with a free trial) |
| Referrer reward | **+7 days** of Premium for each friend who becomes **qualified** |
| Qualified | Friend verifies phone **and** completes onboarding **and** finishes a first lesson or 10 MCQs within 7 days |
| Milestone bonus | 5 qualified referrals: +7 bonus days; 10 qualified referrals: +14 bonus days (plus badges) |
| **Cap: per year** | **Max 90 bonus days earned per calendar year** (referral rewards plus milestone bonuses) |
| **Cap: per month** | **Max 30 bonus days earned in any calendar month** |
| **Cap: stored balance** | Total unused bonus days banked at any time cannot exceed **60 days** |
| Cap: referrals counted | Max 15 qualified referrals counted per year |
| Referee cap | The friend's welcome reward is granted once per verified person |

### 17.3 Requirements
- FR-REF-1: **Refer & Earn** page: link/code, share buttons, invite status list (Invited → Joined → Qualified, showing only the friend's first name/initial), days earned this month and year versus the caps, milestones.
- FR-REF-2: Bonus days are granted through the **entitlement service** (section 4.2). For a paying subscriber, days **extend the plan's end date** (or are added after the current period); for a free-tier user they activate Premium immediately for the earned period.
- FR-REF-3: Rewards are **held until qualification**; the referrer is notified when days are credited. When a cap is reached, the page shows the cap and the date it resets; further referrals still count as invites but earn no days.
- FR-REF-4: Bonus days **stack** until the stored-balance cap; remaining Premium time is shown on the Subscription & Plans page. Bonus days have **no cash value**, cannot be transferred or redeemed for refunds.
- FR-REF-5: Fraud prevention: one reward per verified phone/device/payment identity; self-referral and duplicate detection; disposable-number blocking; velocity limits; suspicious referrals go to manual review; rewards can be revoked and the ledger is audited.
- FR-REF-6: No contact-book upload; sharing is user-initiated.
- FR-REF-7: Terms: referral rewards may be changed, are subject to fraud checks and the caps above.
- FR-REF-8: Admin: configure reward values, **all caps**, campaigns (e.g., double-days weekend, which may temporarily lift the monthly cap but never the yearly cap), view fraud queue and referral funnel.

### 17.4 Metrics
Invites per active user, invite → signup → qualified conversion, viral coefficient, cost per qualified referral in premium days, fraud rate.

### 17.5 Acceptance criteria
- Reward credits exactly once per qualified referral, are traceable in the ledger, and never exceed the monthly, yearly or stored-balance caps (tested at, below and above each cap).
- Self-referral and duplicate-phone attempts are blocked in 100% of test cases.
- Premium-days expiry updates the entitlement check used by feature gating within 1 minute.

---

## 18. Feature F14 — Optional Subject Selection and Preparation

### 18.1 Purpose
The Mains optional (two papers, 250 marks each, 500 in total; verify with the latest notification) is a major scoring decision. Help the aspirant **choose the right optional with data**, then prepare for it with the same structure used for GS.

### 18.2 Scope
- Catalogue of all UPSC optional subjects (about 48: 25 subjects such as Anthropology, Geography, History, Law, Political Science & IR, Public Administration, Sociology, Philosophy, Psychology, Economics, engineering and science subjects, plus literature of 23 languages). The list is admin-configurable.
- **Launch set** of fully built optionals chosen by demand **[CONFIRM which, e.g., 5–6]**; the rest show "coming soon" with a waitlist.

### 18.3 Selection requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-OPT-1 | **Optional hub**: browse subjects with syllabus (Paper I and II), overlap with GS, content availability, language availability, typical effort and scoring notes (descriptive, clearly "indicative") | P0 |
| FR-OPT-2 | **Selection quiz / guide**: inputs are graduation subject, interest, prior knowledge, available time, language comfort, and preference for static vs. dynamic content. Output is a ranked shortlist with reasons and trade-offs. It is **advice, not a guarantee** | P0 |
| FR-OPT-3 | **Compare** up to 3 optionals side by side: syllabus size, GS overlap %, sample topics, resource availability, and our content coverage | P0 |
| FR-OPT-4 | **Try before you choose**: free sample lessons, a short diagnostic quiz and one free sample answer evaluation per shortlisted optional (fair-use limited) | P0 |
| FR-OPT-5 | **Select / change optional**: confirm with a warning about lost context; progress per optional is preserved if the user switches back. Switching limits may apply **[CONFIRM]** | P0 |
| FR-OPT-6 | Optional can be chosen at onboarding or later; users targeting Prelims only can skip and revisit | P0 |
| FR-OPT-7 | Interview and DAF (F10) pick up the chosen optional automatically | P1 |

### 18.4 Preparation requirements (once selected)
- FR-OPT-8: The chosen optional appears as a **subject in Learn** with its own Paper I and Paper II learning paths, lessons, Quick Summary, Mind Map and AI tutor, built on the same content model as GS (section 6).
- FR-OPT-9: **Optional PYQs**: Paper I and Paper II questions by year and topic, with model answer outlines, in the Mains PYQ page (new tab "Optional").
- FR-OPT-10: **Answer evaluation** with optional-specific rubrics (the rubric table is per subject; some subjects need diagrams, formulas, case law or maps).
- FR-OPT-11: **Daily answer writing** (F11) can draw from the optional, with a configurable GS/optional mix.
- FR-OPT-12: **Progress dashboard** (F7) shows an Optional view: syllabus coverage, answers scored per paper, weak topics.
- FR-OPT-13: **Mistake and revision** engine (F8) covers optional topics; test series may include optional tests (not ranked at launch).
- FR-OPT-14: The AI tutor and Ask YoLearn (F1) use the user's optional as context, and answers cite optional lessons.

### 18.5 Content and legal
Same sourcing rules as section 6.5. Literature and language optionals need language-qualified reviewers. Subjects with heavy diagrams, maths or code need specialised authoring.

### 18.6 Data
`OptionalSubject(id, name, papers, languages, status, overlap_tags)`, `UserOptional(user, optional_id, selected_at, switched_from)`; optional content reuses `Subject/Unit/Lesson/Question` with `paper = OPT-1 | OPT-2`.

### 18.7 Acceptance criteria
- Selection quiz returns a shortlist in under 2 seconds and every recommendation lists reasons.
- After selection, the Learn path, PYQs and evaluator for that optional are available within 5 seconds, with prior progress retained on a switch back.
- A subject marked "coming soon" never exposes unpublished content.

---

## 19. Platforms
- Responsive web app (desktop + mobile web) delivered as a **PWA** (installable, push notifications where supported).
- **Later:** React Native/Flutter apps if retention data shows mobile-app demand **[CONFIRM]**.
- Landing site is SEO-optimised (server-rendered) and separate from the app shell.

---

## 20. Analytics and KPIs
Key events: `signup`, `onboarding_complete`, `lesson_start/complete`, `ai_message_sent`, `ai_answer_helpful`, `mcq_answer`, `test_start/submit`, `evaluation_requested/delivered`, `news_read`, `map_feature_open`, `short_watch`, `ai_usage`, `paywall_view`, `trial_start`, `subscribe`, `renew`, `churn`. Funnels: landing → signup → first AI use → first lesson → D7. Cohort retention by target type and language. AI quality dashboards: thumbs, reports, refusal rate, latency, cost per user.

---

## 21. Scope and planning

This PRD describes the **complete product as a single scope**; it is not divided into phases. Engineering sequencing is decided by the engineering plan.

**Content is planned separately.** Content (subject books, PYQ years, current-affairs archive, shorts, map layers, optional subjects, interview bank) is the longest-lead work, and its rollout is split into content phases in a dedicated **Content Plan** document, produced on request, not in this PRD.

## 22. Current prototype (what already exists)
Built in `yolakshya/` with mocked AI and `localStorage` (demo mode). It now covers the PRD features at demo depth:
Landing, onboarding (target, optional subject, referral code), **subscription and plans** (₹299 / ₹2,499, simulated checkout, free-tier limits), Ask YoLearn with the fictional mentor label, Current Affairs, Learn (18 subjects, target-based path switch, Open Book, AI tutor chat, live call), Prelims (GS practice, CSAT, tests, **ranked mocks with rank, percentile and opt-in leaderboard**), Mains (answer evaluation, PYQ with Optional tab, **daily answer writing with streak and freezes**), **mistake notebook, spaced revision and daily practice**, **optional subject hub and selection guide**, **interview prep (DAF, question map, practice bank, mock panel, feedback report)**, **community doubts and peer review**, **AI maps (schematic) with map quiz**, **Shorts**, **progress dashboard (Overall, Prelims, Mains)**, **Refer & Earn with all caps**.

**Gaps to production:** real backend, auth and server-side entitlements; real payments; real LLM + RAG; real content and question banks (all content is sample); handwritten OCR; voice and video for live call and interviews; news ingestion pipeline; licensed GIS map data and official boundaries; produced videos for Shorts; real cohort for ranking; moderation tooling; admin/CMS; analytics warehouse; testing and observability.

Prototype design language (DLS): midnight navy, steel blue and sunrise gold from the BrightPath AI brand reference; Fraunces + Plus Jakarta Sans.

---

## 23. Technical architecture (recommended)

### 23.1 High level
```
Clients (PWA React app, Admin web) → API gateway / BFF
Services: Auth · Content (syllabus, lessons, questions, tests) · Learning/Progress · Subscription & Billing · AI Gateway (chat, tutor, evaluator, live call) · Current Affairs pipeline · Maps · Video/Shorts · Notifications · Analytics
Data: PostgreSQL (+ pgvector, PostGIS) · Redis (cache, rate limit, queues) · Object storage (images, PDFs, uploads) · Search (OpenSearch/Meilisearch) · Data warehouse (BigQuery/ClickHouse)
Async: job queue (BullMQ/Celery) · schedulers for ingestion
External: LLM provider(s), STT/TTS, OCR, video streaming, payments, push/email/WhatsApp
```
Start as a **modular monolith** (one backend repo, clear module boundaries) and split services only when needed.

### 23.2 Suggested stack **[CONFIRM with team]**
- Frontend: React + TypeScript + Vite (current) for the app; Next.js (or static) for landing/SEO; MapLibre GL; Zustand/TanStack Query.
- Backend: Node.js (NestJS) or Python (FastAPI); the AI/pipeline workers are easiest in Python.
- DB: PostgreSQL with pgvector and PostGIS; Redis.
- AI: Claude API via a thin internal gateway; embedding model; optional realtime voice API for live call; OCR (cloud or open-source) for handwriting.
- Infra: containerised on a major cloud with a CDN; IaC; CI/CD with preview environments; Sentry + OpenTelemetry.
- Payments: Razorpay Subscriptions (UPI AutoPay, cards, net banking).

### 23.3 Core data entities (abridged)
`User, Profile(target, level, language), Subscription, Entitlement, ReferralDaysLedger, Payment, Invoice, Subject, Unit, Lesson, LessonBlock, SyllabusTopic, ContentTag, Question(Prelims), QuestionOption, MainsQuestion, ModelAnswer, Test, TestAttempt, AttemptAnswer, Evaluation(rubric scores, feedback), Rubric, NewsSource, RawArticle, Story, StoryMCQ, MapLayer, MapFeature, Short(video), Note, Bookmark, ChatThread, ChatMessage, Event, ProgressAggregate, Notification, FeatureFlag, PromptVersion, AuditLog`.

### 23.4 AI platform requirements
- One AI gateway: prompt templates versioned in DB; model routing; retries/timeouts; streaming; usage accounting; per-user rate limits; full request logging with PII redaction.
- RAG service: ingestion of lessons/questions/news into chunks with syllabus tags; hybrid search; citations.
- Evaluation harness: golden sets for chat, evaluator and MCQ generation; regression run on each change; human review sampling.
- Safety: prompt-injection defences, content filters, "UPSC-only" scope classifier, abuse monitoring.

---

## 24. Non-functional requirements
| Area | Requirement |
|---|---|
| Performance | LCP < 2.5 s on 4G; API p95 < 400 ms (non-AI); AI first token < 2 s |
| Scalability | Support 100k registered / 10k daily active users at launch with autoscaling; tests with 5k concurrent exam-mode users |
| Availability | 99.5% monthly; exam-mode tests must auto-save progress and resume after disconnect |
| Security | OWASP ASVS L2; encryption in transit and at rest; secrets in a vault; least-privilege IAM; audit logs; rate limiting; bot protection on signup |
| Privacy | DPDP Act 2023 compliance: consent, purpose limitation, data export/delete, minors' handling (age gate 18+ or guardian consent) **[CONFIRM]**, data residency in India |
| Accessibility | WCAG 2.1 AA; keyboard navigation; captions on video; adjustable font size |
| Localisation | English + Hindi; Devanagari fonts; number/date formats |
| Reliability of content | No content is shown to students unless status = published and reviewed |
| Observability | Structured logs, tracing, SLO dashboards, cost dashboards for AI usage |
| Testing | Unit + integration + e2e (Playwright); load tests; AI eval suite as a release gate |

---

## 25. Risks and mitigations
| Risk | Impact | Mitigation |
|---|---|---|
| **Content licensing** for "all subject books" | Legal takedown, no content | Original/licensed/public sources only (§6.5); legal review before content build |
| AI hallucination in facts | Loss of trust | RAG with citations, "not sure" behaviour, expert-reviewed golden set, report button |
| Evaluator inaccuracy | Students mis-calibrate | Rubrics, human calibration, disclaimers, show reasoning |
| Current affairs copyright | Legal | Original summaries, link-out, licensed feeds |
| Map boundary compliance | Legal/regulatory | Official boundary data, geo-legal review |
| High AI cost | Margin loss | Routing, caching, fair-use limits per plan, pricing reviewed against cost per active user |
| Trial / free tier / referral abuse | Cost leakage | Phone verification, device checks, one trial per identity, rate limits |
| Subscription churn and failed renewals | Revenue loss | Grace period, retry logic, reminders, yearly plan incentive |
| Content production bottleneck | Delay | Start early, CMS + AI drafting + review workflow |
| Community abuse, spam, plagiarised paid notes | Safety, legal | Automated checks, moderation queue, pseudonyms, no DMs, intermediary-rules compliance |
| Referral fraud / ranking cheating | Cost leakage, unfair ranks | Phone/device checks, held rewards, integrity flags, manual review queue |
| Interview recordings privacy | Trust, DPDP | Opt-in, encryption, auto-delete, fictional panel |
| Optional subjects need specialist authors; wide catalogue | Delay, quality | Launch with a small high-demand set, waitlist for the rest |
| Persona misuse | Trust/ethics | Fictional persona, visible AI label, no real-person likeness |
| Exam pattern changes | Stale formats | Config-driven exam patterns and rubrics |

---

## 26. Open questions
1. Content strategy per subject: original, licensed, or public sources? Who authors and reviews? Budget and team?
2. Avatar level at launch (static, voice, or video)? Name and look of the persona?
3. Current-affairs sources and licences? Newspaper partnerships?
4. Subscription details: prices inclusive of GST? Free-tier scope, free trial length, refund policy, and fair-use limits per plan?
5. Languages at launch (English + Hindi only, or more)?
6. Platform priority: PWA first, or native apps early?
7. Team size, timeline and target launch date?
8. Which optional subjects ship first, and are state PSC exams in the roadmap?
9. Mock ranking: minimum cohort size before showing exact rank? Public leaderboard allowed?
10. Referral reward values and caps (defaults in section 17), and whether referral days apply to existing paid subscribers?
11. Interview prep: human mentor add-on, video analysis, pricing?
12. Community: who moderates, and are any peer-review rewards allowed?
13. Legal counsel for PYQ reproduction, content licences, and DPDP compliance?

---

## 27. Appendix

### 27.1 Glossary
**GS** General Studies · **CSAT** Civil Services Aptitude Test (Paper II) · **PYQ** Previous Year Question · **RAG** Retrieval-Augmented Generation · **DLS** Design Language System · **DPDP** Digital Personal Data Protection Act.

### 27.2 Free vs Premium (editable defaults)
| Capability | Free (open) | Premium (₹299/mo or ₹2,499/yr) |
|---|---|---|
| Learn lessons, subject books, Quick Summary, Mind Map | **All, unlimited reading** | Same + PDF downloads |
| AI tutor in lessons and Ask YoLearn | 5 AI messages per day (shared) | Unlimited (fair use) |
| AI live call | No | Yes (monthly minutes cap) |
| PYQs (Prelims GS and CSAT) | **All questions, practice mode, with explanations** | + full-length timed papers, analysis |
| Topic-wise GS and CSAT practice | **Unlimited** | Unlimited |
| Tests and ranking | 1 ranked mock per month | All class tests, test series, rankings, personalised tests |
| Mains PYQ questions | **All, unlimited** | + all model answers |
| Mains model answers | 5 per month | Unlimited |
| Answer evaluation and daily answer writing | Daily question is free; 2 evaluations per month | Unlimited within fair use, handwritten upload |
| Mistake notebook and daily practice | **Capture, view and daily revision of own mistakes** | + personalised tests, AI variants, insights |
| Current affairs | **Daily digest, full reading**; 5 news MCQs per day | + compilations, archive search, unlimited MCQs, AI summary |
| Maps | Basic exploration | AI maps, layers, map quizzes |
| Shorts | 5 per day | Unlimited |
| Optional subject | **Selection guide, sample lessons, comparison** | Full optional preparation, PYQs, evaluation |
| Interview prep | Practice question bank | DAF question map, mock interviews (monthly cap), feedback reports |
| Community | Read; 3 doubts per month | Unlimited posting, answers, peer review |
| Progress dashboard | Basic (streak, coverage, accuracy) | Full (topic heatmap, weak-area engine, reports) |
| Daily Targets, streaks | **Free** | Free |
| Refer & Earn | **Free** (earns Premium days, capped) | Extends plan, capped |

### 27.3 Definition of Done (per feature)
Requirements met and acceptance criteria passed · unit/integration/e2e tests · analytics events firing · accessibility check · AI eval suite passing (if AI) · content reviewed (if content) · security review · docs updated · feature flag configured.
