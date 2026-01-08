export const analyzeResume = async (file) => {
    const formData = new FormData();
    formData.append("resume", file); // ✅ Match backend API key

    try {
        const response = await fetch("http://127.0.0.1:5000/upload", { // ✅ Ensure the correct endpoint
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            throw new Error("Failed to analyze resume");
        }

        return await response.json();
    } catch (error) {
        console.error("Error analyzing resume:", error);
        return { error: "Failed to analyze resume" };
    }
};
