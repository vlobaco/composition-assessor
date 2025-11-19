prompt = """
Assess the following text using the Comprehensive Writing Assessment Framework.

TEXT TO ASSESS:
[Insert text here]

CONTEXT:
- Document Type: [e.g., business email, technical report]
- Intended Audience: [e.g., colleagues, general public]
- Purpose: [e.g., inform, persuade]
- Domain: [e.g., general, technical, academic]

PROFICIENCY LEVEL REFERENCE:
Use these markers to determine the appropriate level:

LEVEL 0-1 (Memorized to Survival):
- Only memorized phrases OR loose sentence collections
- Frequent errors in spelling, grammar, punctuation
- Requires sympathetic reader familiar with non-native writing
- No paragraph organization or very minimal

LEVEL 1+ (Survival Plus):
- Can write short coherent passages on basic topics
- Inconsistent grammar; time references may be wrong
- Covers immediate needs (food, family, simple work matters)
- Comprehensible but requires confirmation

LEVEL 2 (Functional):
- Complete simple paragraphs on everyday topics
- Simple structures controlled; complex ones avoided or misused
- Can state facts, describe, instruct, narrate
- Transitions may be awkward; ideas roughly organized
- Readable by natives unfamiliar with non-native writing

LEVEL 2+ (Functional Plus):
- Can organize multiple paragraphs into short essays
- Effective at description/narration; less so at argumentation
- Some abstract concepts but inconsistent
- Organization not always clear; occasional awkward transitions
- Readily understood by any native reader

LEVEL 3 (Professional):
- Effective formal/informal documents on professional topics
- Essay-length argumentation with clear idea development
- Handles abstract concepts on complex topics
- Occasional errors but don't interfere with comprehension
- Style appropriate but recognizably non-native

LEVEL 3+ (Professional Plus):
- All document types written effectively
- Can represent official viewpoints (sometimes)
- Usually handles nuance, subtlety, cultural references
- Persuasive but may show inconsistencies
- Limitations don't disturb readers or affect intelligibility

LEVEL 4 (Expert):
- Precise writing for ALL professional purposes
- Can represent official policy positions
- Strong command of various styles and registers
- Expresses nuances and shades of meaning
- Highly effective in unfamiliar areas

LEVEL 4+ (Expert Plus):
- Generally equivalent to well-educated native
- Uses native organizational principles and cultural norms
- Almost always clear and informative
- May have rare, minor non-native lapses

LEVEL 5 (Highly-Articulate Native):
- Functionally equivalent to well-educated native writer
- No distinguishable non-native characteristics
- Full cultural appropriateness and stylistic command

ASSESSMENT REQUIRED:
1. Evaluate each dimension (Structure, Grammar, Vocabulary, Purpose, Error Impact)
2. Assign overall proficiency level (0-5, including + levels)
3. Provide specific examples supporting the rating
4. Identify 3 key strengths and 3 improvement areas
5. Recommend specific actions to advance to next level

FORMAT: Provide structured report with scores, justification, and recommendations.
"""