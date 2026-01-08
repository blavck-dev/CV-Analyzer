import React, { useState } from "react";
import "./style.css"; // Ensure this file exists with the necessary styles

const UploadForm = ({ updateAnalysis }) => {  // ✅ Accept updateAnalysis as a prop
    const [file, setFile] = useState(null);

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!file) {
            alert("Please upload a resume file.");
            return;
        }

        const formData = new FormData();
        formData.append("resume", file);

        try {
            const response = await fetch("http://127.0.0.1:5000/upload", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();
            updateAnalysis(data);  // ✅ Update the parent component with the response
        } catch (error) {
            console.error("Error uploading file:", error);
        }
        
        const response = await fetch("http://127.0.0.1:5000/upload", {
            method: "POST",
            body: formData,
        });
        const data = await response.json();
        console.log("Response from backend:", data); // تأكد أن score يظهر هنا
        updateAnalysis(data);        

    };

    return (
        <div>
            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="logo">
                    <h1>ResuMate AI</h1>
                </div>
                <div className="actions">
                    <button className="menu-toggle">
                        <i className="bx bx-menu"></i>
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="hero">
                <div className="hero-content">
                    <h1>Analyze Your Resume with ResuMate AI</h1>
                    <p>Upload your resume and get actionable insights to improve it.</p>
                    <form onSubmit={handleSubmit} className="file-upload">
                        <label htmlFor="resume-file">
                            <i className="bx bx-cloud-upload"></i>
                            Upload Your Resume
                        </label>
                        <input
                            type="file"
                            id="resume-file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            required
                        />
                        <button type="submit" className="upload-btn">Analyze</button>
                    </form>
                </div>
            </header>
        </div>
    );
};

export default UploadForm;