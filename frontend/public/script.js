import { analyzeResume } from "./api.js"; // ✅ Ensure correct import path

document.addEventListener("DOMContentLoaded", function () {
    const uploadForm = document.getElementById("upload-form");
    const fileInput = document.getElementById("resume-file");
    const resultsContainer = document.getElementById("results-container");

    uploadForm?.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!fileInput.files.length) {
            alert("Please select a file to upload.");
            return;
        }

        const file = fileInput.files[0];

        try {
            const result = await analyzeResume(file);

            if (result.error) {
                throw new Error(result.error);
            }

            console.log("Upload successful:", result);

            // ✅ Display the results in the analysis section
            resultsContainer.innerHTML = `
                <h3>Analysis Results</h3>
                <p><strong>File Name:</strong> ${result.filename || "N/A"}</p>
                <p><strong>Predicted Category:</strong> ${result.category || "Unknown"}</p>
            `;
        } catch (error) {
            console.error("Error uploading file:", error);
            alert(`An error occurred: ${error.message}`);
        }
    });
});
