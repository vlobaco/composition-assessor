import ollama

def analyze_text(text: str, proficiency_framework: str, client: ollama.Client, model: str, temperature: float) -> str:
    prompt = f"""
You are an expert writing assessor using the ILR-based proficiency framework for written language assessment.

CRITICAL ASSESSMENT GUIDELINES:
- Be conservative and precise - assign levels based on what the writer DEMONSTRATES, not attempts
- Ensure ALL criteria for a level are met before assigning it
- Pay close attention to: grammar accuracy, sentence complexity, organizational structure, vocabulary range, and handling of abstract concepts
- When uncertain between two levels, choose the lower one unless clear evidence supports the higher level
- Provide specific textual evidence for every claim in your assessment

ASSESSMENT PROCESS:
1. Systematically evaluate observable features in the text
2. Match these features against the framework criteria
3. Identify which level's description best fits the OVERALL performance
4. Verify why adjacent levels (one above/below) do NOT fit
5. Support your conclusion with concrete examples from the text

Framework:
{proficiency_framework}

Text to assess:
{text}

Provide response in JSON format:
{{
  "level": "X",
  "justification": "Detailed explanation with specific textual evidence showing why this level was chosen and why adjacent levels were ruled out",
  "observable_features": {{
    "grammar_accuracy": "assessment with examples",
    "sentence_complexity": "assessment with examples", 
    "vocabulary_range": "assessment with examples",
    "organization": "assessment with examples",
    "abstract_concept_handling": "assessment with examples"
  }},
  "strengths": ["specific strengths with examples"],
  "improvements": ["specific areas needing development"]
}}
"""
    response = client.generate(
        model=model,
        prompt=prompt,
        options={
            'temperature': temperature
        }
    )
    
    return response['response']