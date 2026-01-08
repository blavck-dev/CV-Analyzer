import React, { useState } from "react";
import UploadForm from "./components/UploadForm";

function App() {
    const [analysisData, setAnalysisData] = useState(null);

    function updateAnalysis(newData) {
        setAnalysisData(newData);
    }

    return (
        <div className="app-container">
            {/* قسم تحميل السيرة الذاتية */}
            <div className="upload-section">
                <UploadForm updateAnalysis={updateAnalysis} />
            </div>

            {/* قسم عرض النتائج */}
            {analysisData && (
                <div className="results-section">
                    <h2 className="results-title">🔍 Analysis Results</h2>

                    <div className="result-card">
                        <i className="fas fa-file-alt"></i>
                        <span className="result-text">Filename:</span>
                        <span className="result-value">{analysisData.filename}</span>
                    </div>

                    <div className="result-card">
                        <i className="fas fa-star"></i>
                        <span className="result-text">Score:</span>
                        <span className="result-value">{analysisData.score}%</span>
                    </div>

                    <div className="result-card">
                        <i className="fas fa-briefcase"></i>
                        <span className="result-text">Category:</span>
                        <span className="result-value">{analysisData.category}</span>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
