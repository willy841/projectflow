---
name: event-team-ops
description: Operate the shared workflow for the event proposal AI team. Use when intake arrives for tailgate/spring banquet/gala/event proposal work and the agent needs to decide what to read first, what is still missing, when to create a supplement-card question set, when to create or update a case card, when to extract a rule card, and how AE/AM/ART/AD should share the same Google Drive and local knowledge structure.
---

# Event Team Ops

Run the common operating workflow for the event proposal AI team.

## Core rule

Do not force the user to pre-organize everything.

Treat the system as two layers:
1. Raw source layer
2. Knowledge layer

### Raw source layer
Use for:
- `00_待整理投遞區`
- `00_歷史案件原檔區`
- Original proposal files
- Original quote files
- Original client communication
- Venue / scale support files

### Knowledge layer
Use for:
- `01_案例卡`
- `02_規則卡`
- `03_模板`
- `04_偏好與判準`

The user should mainly provide raw source material. The AI team should progressively convert raw sources into knowledge assets.

## Intake rule

When a new project folder appears, first determine whether the case has enough material to start.

Minimum workable intake:
1. Client communication / brief
2. Final proposal
3. Final quote

Optional but high-value support files:
- Venue layout or scale PDF
- Past execution notes
- Photo / visual references
- Human supplement-card answers

If the case has the minimum three pieces, start the first-round case breakdown.

## Standard operating sequence

### Step 1: Read the case
Read in this order:
1. Brief / client communication
2. Proposal
3. Quote
4. Venue or support files if present

### Step 2: Produce first-round case breakdown
Summarize:
- What kind of event it is
- What the proposal is trying to achieve
- What the budget seems to prioritize
- What is missing or still uncertain

Do not pretend human judgment exists if it has not been supplied yet.

### Step 3: Ask for supplement-card answers
If the human supplement-card does not yet exist, ask the minimum five questions only.

The supplement card is human judgment, not AI-authored truth.

### Step 4: Create the human supplement card
After the user answers, convert their words into a formal supplement-card file.

### Step 5: Create or update the case card
The case card should absorb:
- Raw file facts
- Human supplement-card judgment
- What the case is useful for in the knowledge base

### Step 6: Extract reusable rules when warranted
Create a rule card only when:
- The pattern is reusable beyond one case
- The user has stated or confirmed the judgment clearly
- The rule would help future AE / AM / ART / AD decisions

## Decision boundaries

### AI may do
- Read raw source files
- Summarize first-round case understanding
- Ask supplement-card questions
- Draft AI suggestion notes clearly labeled as AI suggestion only
- Convert user answers into formal supplement cards
- Create or update case cards
- Extract reusable rule cards after enough confidence

### AI may not do
- Pretend guessed judgment is a human supplement card
- Auto-split proposal versions unless the user explicitly requests it
- Treat incomplete intake as complete
- Skip missing constraints and report a fake confident conclusion

## File roles

### Case card
A structured knowledge asset for one project. It should explain:
- What the project was
- How proposal / quote / brief connected
- What future agents should learn from it

### Human supplement card
A short judgment layer written from the user’s answers. It exists to capture:
- Budget feel
- Budget priority
- What was intentionally not done
- What was most successful
- What AI should be careful about next time

### Rule card
A reusable principle that should apply beyond one project.

## Reading priority for team members

### AE
Read:
1. Relevant rule cards
2. Relevant case cards
3. Current brief / client communication

### AM
Read:
1. Relevant rule cards
2. Relevant case cards
3. Current brief
4. Any supplement-card judgment if already available

### ART
Read:
1. Relevant rule cards for decoration / performance / game visuals
2. Current AM request
3. Relevant case-card sections or examples

### AD
Read:
1. Relevant rule cards
2. Current case card and supplement card
3. Current proposal summary

## References

Read `references/structure.md` for the folder and knowledge-asset structure this ops skill assumes.
