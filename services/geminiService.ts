
import { AnalysisResult } from "../types";

/**
 * Communicates with the local Python Backend (app.py) 
 * to execute the two-stage algorithm pipeline.
 */
export const analyzeImage = async (
  base64Image: string,
  targetLanguage: string
): Promise<AnalysisResult> => {
  try {
    const response = await fetch("http://localhost:5000/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image: base64Image,
        targetLanguage: targetLanguage,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Backend engine failure.");
    }

    return await response.json();
  } catch (error: any) {
    console.error("Pipeline Error:", error);
    throw new Error(
      error.message === "Failed to fetch" 
        ? "Cannot connect to Backend. Did you run 'python app.py'?" 
        : error.message
    );
  }
};
