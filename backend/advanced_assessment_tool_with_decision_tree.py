prompt = f"""
You are an expert writing assessor. Evaluate the following text systematically using the decision tree below.

Text to assess:
{text}

ASSESSMENT DECISION TREE:

STEP 1 - Basic Functionality Check:
□ Can the text communicate a complete idea? 
  NO → Level 0-1 range
  YES → Continue to Step 2

STEP 2 - Sentence & Paragraph Coherence:
□ Are sentences grammatically complete and connected?
□ Do paragraphs exist with internal coherence?
  SENTENCES ONLY / LOOSE CONNECTION → Level 1-1+ range
  COHERENT PARAGRAPHS → Continue to Step 3

STEP 3 - Multi-Paragraph Organization:
□ Are multiple paragraphs organized with clear relationships?
□ Can the text sustain topics beyond immediate personal needs?
  BASIC ORGANIZATION, SIMPLE TOPICS → Level 2 range
  GOOD ORGANIZATION, VARIED TOPICS → Continue to Step 4

STEP 4 - Abstract Concepts & Complexity:
□ Does the text handle abstract concepts effectively?
□ Is argumentation present and sustained?
□ Are transitions smooth and purposeful?
  SOME ABSTRACTION, EMERGING ARGUMENTATION → Level 2+ 
  CONSISTENT ABSTRACTION, EFFECTIVE ARGUMENTATION → Continue to Step 5

STEP 5 - Professional Quality:
□ Is the writing effective for formal professional purposes?
□ Are complex topics (economics, science, policy) handled well?
□ Do errors interfere with comprehension?
  EFFECTIVE, MINOR ERRORS, SLIGHTLY NON-NATIVE → Level 3 range
  HIGHLY EFFECTIVE, MINIMAL ERRORS → Continue to Step 6

STEP 6 - Sophisticated Expression:
□ Can the text persuade and represent official viewpoints?
□ Are nuances, subtleties, and cultural references appropriate?
□ Is the style tailored to different audiences?
  MOSTLY EFFECTIVE, SOME INCONSISTENCIES → Level 3+
  CONSISTENTLY EFFECTIVE → Continue to Step 7

STEP 7 - Expert vs Native Distinction:
□ Is writing precise for ALL professional purposes including policy?
□ Is there full command of style levels and registers?
  YES, WITH RARE NON-NATIVE ELEMENTS → Level 4 range
  YES, INDISTINGUISHABLE FROM NATIVE → Level 5

CRITICAL DISCRIMINATORS:

Between 2 and 2+:
- Can text organize essay-length documents? (2+ yes, 2 no)
- Does text attempt abstract concepts? (2+ yes, 2 no)

Between 2+ and 3:
- Are errors rare and non-interfering? (3 yes, 2+ no)
- Is organization consistently clear? (3 yes, 2+ sometimes)

Between 3 and 3+:
- Can text persuade and defend positions? (3+ usually, 3 sometimes)
- Are sophisticated skills consistent? (3+ usually, 3 emerging)

Between 3+ and 4:
- Precise writing for ALL professional purposes? (4 yes, 3+ most)
- Can represent official policy confidently? (4 yes, 3+ sometimes)

Between 4 and 4+:
- Equivalent to educated native overall? (4+ yes, 4 approaching)

Between 4+ and 5:
- Any detectable non-native elements? (4+ rare, 5 none)

EVALUATION OUTPUT:
1. **Level Assignment**: [Specify level with confidence percentage]
2. **Decision Path**: [Show which discriminators led to this level]
3. **Dimension Scores**: 
   - Structure & Organization: [score/10]
   - Grammar & Syntax: [score/10]
   - Vocabulary & Precision: [score/10]
   - Purpose & Effectiveness: [score/10]
   - Error Impact: [score/10]
4. **Evidence**: [Provide 3-5 specific textual examples]
5. **Level Justification**: [Explain why this level and not adjacent ones]
6. **Advancement Path**: [What would move this to the next level?]
"""