# Composition Assessor

An LLM-powered writing assessment tool that evaluates written compositions using the ILR (Interagency Language Roundtable) proficiency framework. Features a React frontend and FastAPI backend powered by Ollama.

## Overview

Composition Assessor uses local LLM inference through Ollama to provide detailed proficiency assessments of written compositions. The tool analyzes texts across multiple dimensions including grammar accuracy, sentence complexity, vocabulary range, organization, and abstract concept handling.

## Features

- **AI-Powered Assessment**: Uses Ollama for local LLM inference to analyze compositions
- **ILR Proficiency Levels**: Assigns levels from 0 to 5 (with + modifiers) based on the ILR framework
- **Detailed Feedback**: Provides justification, observable features analysis, strengths, and areas for improvement
- **Batch Processing**: Upload and assess multiple files at once
- **Export to Word**: Download individual or combined assessment reports as Word documents
- **Responsive UI**: Clean React interface with real-time processing status

## Assessment Output

Each assessment includes:

- **Proficiency Level**: ILR-based level (0, 0+, 1, 1+, 2, 2+, 3, 3+, 4, 4+, 5)
- **Level Justification**: Detailed explanation with textual evidence
- **Observable Features**:
  - Grammar accuracy
  - Sentence complexity
  - Vocabulary range
  - Organization
  - Abstract concept handling
- **Strengths**: Specific strengths with examples
- **Areas for Improvement**: Actionable feedback

## Technology Stack

### Frontend

- **React 19.2** with Create React App
- **Lucide React** for icons
- **Tailwind CSS** (via class utilities)

### Backend

- **FastAPI** with Uvicorn
- **Ollama** Python client for LLM inference
- **Pydantic** for data validation

## Prerequisites

### Required Software

1. **Node.js** (v18 or higher)
   - Download from [nodejs.org](https://nodejs.org/)

2. **Python 3.11+** (required for `tomllib` support)
   - Download from [python.org](https://www.python.org/)

3. **Ollama** (for local LLM inference)
   - Install from [ollama.ai](https://ollama.ai/)
   - Pull your desired model: `ollama pull <model-name>`

### Ollama Setup

The backend connects to an Ollama instance. You can run Ollama locally or on a remote server:

```bash
# Install Ollama (macOS)
brew install ollama

# Or download from https://ollama.ai/

# Start Ollama server
ollama serve

# Pull a model (example)
ollama pull llama2
```

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/vlobaco/composition-assessor.git
cd composition-assessor
```

### 2. Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The frontend will be available at `http://localhost:3000`

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# macOS/Linux:
source .venv/bin/activate
# Windows:
.venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 4. Configure the Backend

Edit `backend/config.toml` to match your Ollama setup:

```toml
# LLM Configuration
model = "gpt-oss:20b"              # Your Ollama model name
base_url = "http://localhost:11434" # Ollama server URL
temperature = 0.3                   # Lower = more deterministic

# Assessment Framework
proficiency_framework = "data/profiency_framework.txt"
```

**Configuration Options:**

| Parameter | Description | Example |
|-----------|-------------|---------|
| `model` | Ollama model to use | `llama2`, `mistral`, `gpt-oss:20b` |
| `base_url` | Ollama server URL | `http://localhost:11434` |
| `temperature` | LLM temperature (0.0-1.0) | `0.3` |
| `proficiency_framework` | Path to ILR framework file | `data/profiency_framework.txt` |

### 5. Start the Backend

```bash
cd backend
python main.py
```

The API will be available at `http://localhost:8000`

## Usage

### Running the Application

1. **Start Ollama** (if not already running):

   ```bash
   ollama serve
   ```

2. **Start the backend**:

   ```bash
   cd backend
   source .venv/bin/activate  # or .venv\Scripts\activate on Windows
   python main.py
   ```

3. **Start the frontend** (in a new terminal):

   ```bash
   npm start
   ```

4. **Open the application**: Navigate to `http://localhost:3000`

### Assessing Compositions

1. Click the upload area or drag files to upload compositions
2. Supported formats: `.txt`, `.doc`, `.docx`, `.pdf`
3. Click "Assess All Files" to begin assessment
4. View detailed results by clicking on each file
5. Download reports individually or all at once

## API Reference

### Endpoints

#### Health Check

```http
GET /health
```

Returns `{"status": "healthy"}` if the server is running.

#### Assess Composition

```http
POST /assess
Content-Type: multipart/form-data
```

**Request Body:**

- `file`: The composition file to assess (text file)

**Response:**

```json
{
  "level": "2",
  "justification": "Detailed explanation with textual evidence...",
  "observable_features": {
    "grammar_accuracy": "Assessment with examples",
    "sentence_complexity": "Assessment with examples",
    "vocabulary_range": "Assessment with examples",
    "organization": "Assessment with examples",
    "abstract_concept_handling": "Assessment with examples"
  },
  "strengths": ["Strength 1", "Strength 2"],
  "improvements": ["Improvement 1", "Improvement 2"]
}
```

## Project Structure

```text
composition-assessor/
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── config.toml             # Application configuration
│   ├── requirements.txt        # Python dependencies
│   ├── src/
│   │   └── assessment_tool.py  # Core LLM assessment logic
│   └── data/
│       └── profiency_framework.txt  # ILR proficiency criteria
├── src/
│   ├── App.js                  # Main React component
│   ├── App.css                 # Component styles
│   └── index.js                # React entry point
├── data/
│   └── writing_level_*.txt     # Sample compositions for testing
├── public/
│   └── index.html              # HTML template
└── package.json                # Node.js dependencies
```

## Development

### Frontend Development

```bash
# Start development server with hot reload
npm start

# Run tests
npm test

# Build for production
npm run build
```

### Backend Development

```bash
cd backend

# Run with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Adding a New Assessment Model

1. Pull the model with Ollama: `ollama pull <model-name>`
2. Update `config.toml` with the new model name
3. Restart the backend server

## Troubleshooting

### Common Issues

#### CORS Errors

- Ensure the backend is running on port 8000
- Check that `http://localhost:3000` is in the CORS allowed origins in `main.py`

#### Ollama Connection Failed

- Verify Ollama is running: `ollama list`
- Check the `base_url` in `config.toml` matches your Ollama server
- Ensure the specified model is pulled: `ollama pull <model-name>`

#### Python Version Error

- This project requires Python 3.11+ for `tomllib` support
- Check version: `python --version`

#### Assessment Returns Error

- Check the Ollama logs for model errors
- Verify the model can handle the prompt size
- Try a smaller or different model

## Key Dependencies

### Backend Dependencies

- `fastapi` - Modern web framework
- `uvicorn` - ASGI server
- `ollama` - Ollama Python client
- `pydantic` - Data validation
- `python-multipart` - File upload handling

### Frontend Dependencies

- `react` - UI framework
- `lucide-react` - Icon components

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Victor Lobaco** - [@vlobaco](https://github.com/vlobaco)

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/vlobaco/composition-assessor/issues) on GitHub.
