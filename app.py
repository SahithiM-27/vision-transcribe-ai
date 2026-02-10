import os
import base64
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
CORS(app)

# Use the environment variable for security
api_key = os.environ.get("API_KEY")
if not api_key:
    print("WARNING: API_KEY environment variable not found!")
else:
    genai.configure(api_key=api_key)

class AlgorithmEngine:
    """
    Simulates the backend algorithm execution for OCR and Translation.
    """
    @staticmethod
    def process_image(image_b64, target_lang):
        # Using gemini-3-flash-preview for high accuracy and fast processing
        model = genai.GenerativeModel('gemini-3-flash-preview')
        
        prompt = f"""
        Act as a backend OCR engine.
        Analyze this image and return JSON:
        - detectedLanguage (String)
        - detectedLanguageCode (String)
        - languageDetectionAccuracy (Number 0-100)
        - ocrText (Extracted text)
        - translatedText (Text in {target_lang})
        - confidenceScores (engineAlpha, engineBeta numbers 0-100)
        - languageDistribution (Array of {{name, value}})
        - processingLogs (Array of status strings)
        - imageDescription (Visual details)
        - translatedDescription (Details in {target_lang})
        """
        
        try:
            image_data = base64.b64decode(image_b64)
            response = model.generate_content([
                prompt,
                {"mime_type": "image/jpeg", "data": image_data}
            ])
            
            # Clean potential markdown formatting from response
            text_response = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(text_response)
        except Exception as e:
            raise Exception(f"Algorithmic failure: {str(e)}")

@app.route('/api/analyze', methods=['POST'])
def analyze():
    try:
        data = request.json
        image_data = data.get('image', '')
        if ',' in image_data:
            image_data = image_data.split(',')[1]
            
        target_lang = data.get('targetLanguage', 'English')
        
        print(f"[SYSTEM] Starting scan for language: {target_lang}")
        result = AlgorithmEngine.process_image(image_data, target_lang)
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("Backend Algorithm Server running at http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
