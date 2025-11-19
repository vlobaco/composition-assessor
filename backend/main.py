from ollama import Client
import tomllib
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import json
from src.assessment_tool import analyze_text

with open("config.toml", "rb") as f:
    config = tomllib.load(f)

# Configurations
_client = Client(host=config['base_url'])
_model = config['model']
_temperature = config['temperature']
_proficiency_framework = config['proficiency_framework']
_test_set = config['test_set']

app = FastAPI()

# Add CORS middleware - THIS IS CRITICAL
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],  # Your React app URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ObservableFeatures(BaseModel):
    grammar_accuracy: str
    sentence_complexity: str
    vocabulary_range: str
    organization: str
    abstract_concept_handling: str

class AssessmentResponse(BaseModel):
    level: str
    justification: str
    observable_features: ObservableFeatures
    strengths: List[str]
    improvements: List[str]

@app.post("/assess", response_model=AssessmentResponse)
async def assess_composition(file: UploadFile = File(...)):
    global _client, _model, _temperature, _proficiency_framework
    
    try:
        # Read and decode file content
        content = await file.read()
        text = content.decode('utf-8')
        
        # Your assessment logic here
        response = analyze_text(
            text=text,
            proficiency_framework=_proficiency_framework,
            client=_client,
            model=_model,
            temperature=_temperature
        )
        
        # Parse JSON from response
        beginning_of_json = response.find('{')
        end_of_json = response.rfind('}')
        
        if beginning_of_json == -1 or end_of_json == -1:
            raise ValueError("No JSON object found in response")
        
        parsed_response = json.loads(response[beginning_of_json:end_of_json+1])
        
        # Validate the response structure
        return AssessmentResponse(**parsed_response)
        
    except json.JSONDecodeError as e:
        print(f">>> JSON decode error: {e}")
        print(f">>> Raw response: {response}")
        raise HTTPException(
            status_code=500, 
            detail=f"Failed to parse JSON response: {str(e)}"
        )
    except Exception as e:
        print(f">>> Error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Assessment failed: {str(e)}"
        )

# Health check endpoint for testing
@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)