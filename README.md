# Composition Assessor

A full-stack web application for assessing and evaluating written compositions, featuring a React frontend and Python backend.

## Overview

Composition Assessor is a comprehensive tool designed to help evaluate and provide feedback on written compositions. The application consists of a React-based frontend that provides an intuitive user interface, paired with a Python backend that handles composition processing, storage, and assessment logic.

## Features

- **Composition Analysis**: Evaluate written compositions with structured criteria
- **Interactive Interface**: User-friendly React-based interface
- **Real-time Feedback**: Immediate assessment results
- **RESTful API**: Backend API for managing compositions and assessments
- **Data Persistence**: Store and retrieve composition data
- **Responsive Design**: Works seamlessly across different devices

## Technology Stack

### Frontend
- **React**: Frontend framework
- **Create React App**: Project scaffolding and build configuration
- **JavaScript/JSX**: Primary programming language
- **CSS**: Styling

### Backend
- **Python**: Backend programming language
- **Flask/FastAPI**: Web framework (if applicable)
- **REST API**: Communication protocol between frontend and backend

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 14 or higher) - for the frontend
- npm (comes with Node.js) or yarn
- [Python](https://www.python.org/) (version 3.7 or higher) - for the backend
- pip (Python package installer)

## Installation

### Frontend Setup

1. Clone the repository:
```bash
git clone https://github.com/vlobaco/composition-assessor.git
cd composition-assessor
```

2. Install frontend dependencies:
```bash
npm install
```

or if you're using yarn:
```bash
yarn install
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

3. Install Python dependencies (from the provided requirements.txt):
```bash
pip install -r requirements.txt
```

4. Configure the application:
   - The backend configuration is managed through `config.toml`
   - All required parameters are already defined in this file
   - Modify `config.toml` as needed for your environment

5. Start the backend server:
```bash
python main.py
```

The backend API will typically run on `http://localhost:5000` (or the port specified in your configuration).

## Available Scripts

### Frontend Scripts

In the project root directory, you can run:

#### `npm start`

Runs the frontend app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes. You may also see any lint errors in the console.

#### `npm test`

Launches the test runner in interactive watch mode. See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

#### `npm run build`

Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes. Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

#### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

### Backend Scripts

In the `backend` directory, you can run:

#### `python main.py`

Starts the Python backend server. The API will be available at the configured port (typically `http://localhost:5000`).

#### Development Mode

If using Flask:
```bash
export FLASK_ENV=development  # On macOS/Linux
set FLASK_ENV=development     # On Windows
python main.py
```

Or if configured with hot-reloading:
```bash
python main.py --reload
```

## Project Structure

```
composition-assessor/
├── backend/                    # Python Backend API
│   ├── main.py                # Entry point - main application file
│   ├── requirements.txt       # Python dependencies
│   ├── config.toml            # Configuration file
│   ├── models/                # Data models (optional)
│   ├── routes/                # API routes (optional)
│   ├── services/              # Business logic (optional)
│   ├── utils/                 # Helper functions (optional)
│   └── config.py              # Configuration loader (optional)
├── public/                     # Static files
│   ├── index.html
│   └── ...
├── src/                        # Frontend source
│   ├── components/            # React components
│   ├── services/              # API service calls
│   ├── utils/                 # Utility functions
│   ├── App.js
│   ├── index.js
│   └── ...
├── package.json
└── README.md
```

## Usage

### Running the Full Application

1. **Start the backend server:**
```bash
cd backend
python main.py
```
The API will be available at `http://localhost:5000` (or your configured port)

2. **In a new terminal, start the frontend:**
```bash
# From the project root
npm start
```
The React app will be available at `http://localhost:3000`

3. The frontend will automatically connect to the backend API for data operations

### API Endpoints

The backend provides RESTful API endpoints for managing compositions:

- `GET /api/compositions` - Retrieve all compositions
- `POST /api/compositions` - Create a new composition
- `GET /api/compositions/:id` - Retrieve a specific composition
- `PUT /api/compositions/:id` - Update a composition
- `DELETE /api/compositions/:id` - Delete a composition
- `POST /api/compositions/:id/assess` - Assess a composition

(Note: Actual endpoints may vary based on your implementation)

## Development

### Frontend Development

The frontend is built with React and follows standard React development practices:

- Components are located in `src/components/`
- API calls are handled in `src/services/`
- Follow React best practices for state management and component composition

### Backend Development

The backend is built with Python and may follow various architectural patterns:

- **main.py**: Entry point for the Python backend application
- **config.toml**: Configuration file containing all application parameters
- **Models**: Define data structures (if using ORM like SQLAlchemy)
- **Routes**: Define API endpoints (if using Flask/FastAPI)
- **Services**: Contain business logic and composition assessment algorithms
- **Utils**: Helper functions and utilities

### Python Virtual Environment

It's recommended to use a virtual environment to manage Python dependencies:

```bash
# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Configuration

The backend uses a `config.toml` file for configuration management. All required parameters are already defined in this file, including:

- Server settings (port, host)
- Database configuration (if applicable)
- API settings
- Application-specific parameters

To modify the configuration:

1. Open `backend/config.toml`
2. Update the parameters as needed for your environment
3. Save the file and restart the backend server

Example `config.toml` structure:
```toml
[server]
port = 5000
host = "localhost"

[database]
url = "your_database_url"

[app]
debug = true
```

**Note:** The actual parameters in your `config.toml` may differ based on your application's specific needs.

### Common Python Dependencies

The backend includes a `requirements.txt` file with all necessary dependencies. Common packages may include:

- **Flask** or **FastAPI**: Web framework for building APIs
- **toml** or **tomli**: TOML file parsing for configuration
- **python-dotenv**: Load environment variables (if needed)
- **requests**: HTTP library for making API calls
- **SQLAlchemy**: SQL toolkit and ORM (if using database)
- **pandas**: Data manipulation (if processing composition data)
- **nltk** or **spaCy**: Natural language processing (for text analysis)
- **flask-cors** or **fastapi.middleware.cors**: Handle CORS

All dependencies are already listed in `requirements.txt`. Simply install them with:
```bash
pip install -r requirements.txt
```

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Additional Resources

- [Code Splitting](https://facebook.github.io/create-react-app/docs/code-splitting)
- [Analyzing the Bundle Size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)
- [Making a Progressive Web App](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)
- [Advanced Configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)
- [Deployment](https://facebook.github.io/create-react-app/docs/deployment)
- [Troubleshooting](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## Deployment

### Frontend Deployment

The React frontend can be deployed to various platforms:

- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Deploy with continuous integration from GitHub
- **GitHub Pages**: Use `npm run build` and deploy the `build` folder
- **AWS S3 + CloudFront**: Host static files on AWS

### Backend Deployment

The Python backend can be deployed to:

- **Heroku**: Easy deployment with Git integration and Procfile
- **PythonAnywhere**: Python-specific hosting platform
- **AWS EC2/Elastic Beanstalk**: Scalable cloud hosting
- **DigitalOcean**: VPS hosting with full control
- **Railway/Render**: Modern platform-as-a-service options with Python support
- **Google Cloud Run**: Containerized Python applications

Make sure to:
- Create a `requirements.txt` file with all dependencies (already included)
- Update `config.toml` with production settings
- Configure CORS to allow your frontend domain
- Set up a production database (if applicable)
- Enable HTTPS for secure communication
- Use a production WSGI server like Gunicorn (for Flask) or Uvicorn (for FastAPI)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Victor Lobaco** - [@vlobaco](https://github.com/vlobaco)

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/vlobaco/composition-assessor/issues) on GitHub.

## Acknowledgments

- Built with [Create React App](https://github.com/facebook/create-react-app)
- Powered by [React](https://reactjs.org/)