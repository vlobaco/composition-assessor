import React, { useState } from 'react';
import { FileText, Upload, CheckCircle, AlertCircle, ChevronDown, ChevronUp, BookOpen, Download } from 'lucide-react';

export default function CompositionAssessor() {
  const [files, setFiles] = useState([]);
  const [assessments, setAssessments] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [expandedFile, setExpandedFile] = useState(null);

  const handleFolderUpload = async (e) => {
    const uploadedFiles = Array.from(e.target.files);
    const fileData = uploadedFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      file: file,
      status: 'pending'
    }));
    setFiles(fileData);
    setAssessments({});
  };

  const callAssessmentAPI = async (file) => {
    
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch('http://localhost:8000/assess', {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    return await response.json();
  }

  const processAllFiles = async () => {
    setIsProcessing(true);
    const newAssessments = {};

    for (const file of files) {
      setFiles(prev => prev.map(f => 
        f.id === file.id ? { ...f, status: 'processing' } : f
      ));

      try {
        // Call your assessment API
        const assessment = await callAssessmentAPI(file.file);
        newAssessments[file.id] = assessment;

        setFiles(prev => prev.map(f => 
          f.id === file.id ? { ...f, status: 'complete' } : f
        ));
      } catch (error) {
        console.error('Error processing file:', error);
        setFiles(prev => prev.map(f => 
          f.id === file.id ? { ...f, status: 'error' } : f
        ));
      }
      
      setAssessments({ ...newAssessments });
    }

    setIsProcessing(false);
  };

  const getLevelColor = (level) => {
    const levelMap = {
      '0': 'bg-red-100 text-red-800',
      '0+': 'bg-orange-100 text-orange-800',
      '1': 'bg-yellow-100 text-yellow-800',
      '1+': 'bg-blue-100 text-blue-800',
      '2': 'bg-green-100 text-green-800',
      '2+': 'bg-purple-100 text-purple-800',
      '3': 'bg-indigo-100 text-indigo-800',
      '3+': 'bg-teal-100 text-teal-800',
      '4': 'bg-pink-100 text-pink-800',
      '4+': 'bg-gray-100 text-gray-800',
      '5': 'bg-black-100 text-black-800'
    };
    return levelMap[level] || 'bg-gray-100 text-gray-800';
  };

  const downloadAsWord = (fileName, assessment) => {
    // Create HTML content for the Word document
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Assessment Report - ${fileName}</title>
        <style>
          body { font-family: Calibri, Arial, sans-serif; margin: 40px; line-height: 1.6; }
          h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
          h2 { color: #34495e; margin-top: 30px; border-bottom: 2px solid #95a5a6; padding-bottom: 5px; }
          h3 { color: #16a085; margin-top: 20px; }
          .level-badge { display: inline-block; background-color: #3498db; color: white; padding: 8px 16px; border-radius: 5px; font-weight: bold; font-size: 18px; }
          .justification { background-color: #e8f4f8; padding: 15px; border-left: 4px solid #3498db; margin: 20px 0; }
          .feature { background-color: #f8f9fa; padding: 12px; margin: 10px 0; border-radius: 5px; border: 1px solid #dee2e6; }
          .feature-title { font-weight: bold; color: #2c3e50; margin-bottom: 8px; }
          .strengths { background-color: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 15px 0; }
          .improvements { background-color: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin: 15px 0; }
          ul { margin: 10px 0; padding-left: 20px; }
          li { margin: 8px 0; }
          .metadata { color: #7f8c8d; font-size: 14px; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <h1>Composition Assessment Report</h1>
        <div class="metadata">
          <strong>File:</strong> ${fileName}<br>
          <strong>Date:</strong> ${new Date().toLocaleDateString()}<br>
          <strong>Time:</strong> ${new Date().toLocaleTimeString()}
        </div>
        
        <div style="margin: 20px 0;">
          <span class="level-badge">Proficiency Level: ${assessment.level}</span>
        </div>

        <h2>Level Justification</h2>
        <div class="justification">
          <p>${assessment.justification}</p>
        </div>

        <h2>Observable Features</h2>
        ${Object.entries(assessment.observable_features).map(([key, value]) => `
          <div class="feature">
            <div class="feature-title">${key.replace(/_/g, ' ').toUpperCase()}</div>
            <p>${value}</p>
          </div>
        `).join('')}

        <h2>Strengths</h2>
        <div class="strengths">
          <ul>
            ${assessment.strengths.map(strength => `<li>${strength}</li>`).join('')}
          </ul>
        </div>

        <h2>Areas for Improvement</h2>
        <div class="improvements">
          <ul>
            ${assessment.improvements.map(improvement => `<li>${improvement}</li>`).join('')}
          </ul>
        </div>

        <hr style="margin-top: 40px; border: none; border-top: 1px solid #bdc3c7;">
        <p style="text-align: center; color: #7f8c8d; font-size: 12px; margin-top: 20px;">
          Generated by Composition Assessment Tool
        </p>
      </body>
      </html>
    `;

    // Create a Blob with the HTML content
    const blob = new Blob([htmlContent], { type: 'application/msword' });
    
    // Create download link
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Assessment_${fileName.replace(/\.[^/.]+$/, '')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const downloadAllAssessments = () => {
    // Create HTML content for all assessments
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>All Assessments Report</title>
        <style>
          body { font-family: Calibri, Arial, sans-serif; margin: 40px; line-height: 1.6; }
          h1 { color: #2c3e50; border-bottom: 3px solid #3498db; padding-bottom: 10px; }
          h2 { color: #34495e; margin-top: 30px; border-bottom: 2px solid #95a5a6; padding-bottom: 5px; }
          h3 { color: #16a085; margin-top: 20px; }
          .level-badge { display: inline-block; background-color: #3498db; color: white; padding: 8px 16px; border-radius: 5px; font-weight: bold; font-size: 18px; }
          .justification { background-color: #e8f4f8; padding: 15px; border-left: 4px solid #3498db; margin: 20px 0; }
          .feature { background-color: #f8f9fa; padding: 12px; margin: 10px 0; border-radius: 5px; border: 1px solid #dee2e6; }
          .feature-title { font-weight: bold; color: #2c3e50; margin-bottom: 8px; }
          .strengths { background-color: #d4edda; padding: 15px; border-left: 4px solid #28a745; margin: 15px 0; }
          .improvements { background-color: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin: 15px 0; }
          ul { margin: 10px 0; padding-left: 20px; }
          li { margin: 8px 0; }
          .metadata { color: #7f8c8d; font-size: 14px; margin-bottom: 20px; }
          .assessment-divider { page-break-before: always; margin-top: 50px; border-top: 3px solid #2c3e50; padding-top: 30px; }
          .summary-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .summary-table th { background-color: #3498db; color: white; padding: 10px; text-align: left; }
          .summary-table td { padding: 10px; border: 1px solid #dee2e6; }
          .summary-table tr:nth-child(even) { background-color: #f8f9fa; }
        </style>
      </head>
      <body>
        <h1>Complete Assessment Report</h1>
        <div class="metadata">
          <strong>Total Assessments:</strong> ${Object.keys(assessments).length}<br>
          <strong>Generated:</strong> ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
        </div>

        <h2>Summary Overview</h2>
        <table class="summary-table">
          <thead>
            <tr>
              <th>File Name</th>
              <th>Proficiency Level</th>
            </tr>
          </thead>
          <tbody>
            ${files.filter(f => assessments[f.id]).map(file => `
              <tr>
                <td>${file.name}</td>
                <td><strong>${assessments[file.id].level}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        ${files.filter(f => assessments[f.id]).map((file, index) => `
          <div class="${index > 0 ? 'assessment-divider' : ''}">
            <h2>Assessment ${index + 1}: ${file.name}</h2>
            
            <div style="margin: 20px 0;">
              <span class="level-badge">Proficiency Level: ${assessments[file.id].level}</span>
            </div>

            <h3>Level Justification</h3>
            <div class="justification">
              <p>${assessments[file.id].justification}</p>
            </div>

            <h3>Observable Features</h3>
            ${Object.entries(assessments[file.id].observable_features).map(([key, value]) => `
              <div class="feature">
                <div class="feature-title">${key.replace(/_/g, ' ').toUpperCase()}</div>
                <p>${value}</p>
              </div>
            `).join('')}

            <h3>Strengths</h3>
            <div class="strengths">
              <ul>
                ${assessments[file.id].strengths.map(strength => `<li>${strength}</li>`).join('')}
              </ul>
            </div>

            <h3>Areas for Improvement</h3>
            <div class="improvements">
              <ul>
                ${assessments[file.id].improvements.map(improvement => `<li>${improvement}</li>`).join('')}
              </ul>
            </div>
          </div>
        `).join('')}

        <hr style="margin-top: 40px; border: none; border-top: 1px solid #bdc3c7;">
        <p style="text-align: center; color: #7f8c8d; font-size: 12px; margin-top: 20px;">
          Generated by Composition Assessment Tool
        </p>
      </body>
      </html>
    `;

    // Create a Blob with the HTML content
    const blob = new Blob([htmlContent], { type: 'application/msword' });
    
    // Create download link
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const timestamp = new Date().toISOString().split('T')[0];
    link.download = `All_Assessments_${timestamp}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Composition Assessment Tool</h1>
          <p className="text-gray-600">Upload student compositions for automated proficiency assessment and detailed feedback</p>
        </header>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Upload Compositions</h2>
            <div className="flex gap-2">
              {Object.keys(assessments).length > 0 && (
                <button
                  onClick={downloadAllAssessments}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download All
                </button>
              )}
              {files.length > 0 && (
                <button
                  onClick={processAllFiles}
                  disabled={isProcessing}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isProcessing ? 'Processing...' : 'Assess All Files'}
                </button>
              )}
            </div>
          </div>

          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-10 h-10 text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">Click to select files or drag them here</p>
              <p className="text-xs text-gray-500 mt-1">Supports .txt, .doc, .docx, .pdf files</p>
            </div>
            <input
              type="file"
              multiple
              onChange={handleFolderUpload}
              className="hidden"
              accept=".txt,.doc,.docx,.pdf"
            />
          </label>

          {files.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">{files.length} file(s) loaded</p>
            </div>
          )}
        </div>

        {files.length > 0 && (
          <div className="space-y-4">
            {files.map(file => (
              <div key={file.id} className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{file.name}</h3>
                        <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      {file.status === 'pending' && (
                        <span className="text-sm text-gray-500">Pending</span>
                      )}
                      {file.status === 'processing' && (
                        <span className="text-sm text-blue-600 flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                          Processing
                        </span>
                      )}
                      {file.status === 'error' && (
                        <span className="text-sm text-red-600">Error</span>
                      )}
                      {file.status === 'complete' && assessments[file.id] && (
                        <>
                          <span className={`px-3 py-1 rounded-full text-sm font-bold ${getLevelColor(assessments[file.id].level)}`}>
                            Level {assessments[file.id].level}
                          </span>
                          <button
                            onClick={() => downloadAsWord(file.name, assessments[file.id])}
                            className="p-2 hover:bg-blue-50 rounded-lg text-blue-600 hover:text-blue-700 transition-colors"
                            title="Download as Word document"
                          >
                            <Download className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => setExpandedFile(expandedFile === file.id ? null : file.id)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            {expandedFile === file.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {expandedFile === file.id && assessments[file.id] && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    {/* Justification */}
                    <div className="bg-blue-50 p-4 rounded-lg mb-4 border-l-4 border-blue-500">
                      <div className="flex items-start gap-2">
                        <BookOpen className="w-5 h-5 text-blue-700 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-blue-900 mb-2">Level Justification</h4>
                          <p className="text-sm text-blue-800 leading-relaxed">
                            {assessments[file.id].justification}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Observable Features */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-3 text-lg">Observable Features</h4>
                      <div className="space-y-3">
                        {Object.entries(assessments[file.id].observable_features).map(([key, value]) => (
                          <div key={key} className="bg-white p-4 rounded-lg border border-gray-200">
                            <h5 className="font-medium text-gray-900 mb-2 capitalize">
                              {key.replace(/_/g, ' ')}
                            </h5>
                            <p className="text-sm text-gray-700 leading-relaxed">{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Strengths and Improvements */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <h4 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Strengths
                        </h4>
                        <ul className="space-y-2">
                          {assessments[file.id].strengths.map((strength, idx) => (
                            <li key={idx} className="text-sm text-gray-700 pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-green-600 before:font-bold">
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <h4 className="font-semibold text-orange-700 mb-3 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5" />
                          Areas for Improvement
                        </h4>
                        <ul className="space-y-2">
                          {assessments[file.id].improvements.map((improvement, idx) => (
                            <li key={idx} className="text-sm text-gray-700 pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-orange-600 before:font-bold">
                              {improvement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {files.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>Upload student compositions to begin assessment</p>
          </div>
        )}
      </div>
    </div>
  );
}