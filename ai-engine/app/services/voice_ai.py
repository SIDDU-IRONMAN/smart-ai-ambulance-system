import openai
import os
from typing import Dict, Any

# In production, use environment variables for keys
openai.api_key = os.getenv("OPENAI_API_KEY", "YOUR_OPENAI_KEY")

async def transcribe_audio(file_path: str) -> str:
    """
    Transcribes audio using OpenAI Whisper.
    """
    try:
        with open(file_path, "rb") as audio_file:
            transcript = openai.Audio.transcribe("whisper-1", audio_file)
            return transcript["text"]
    except Exception as e:
        print(f"Transcription error: {e}")
        return ""

async def analyze_emergency(transcript: str) -> Dict[str, Any]:
    """
    Analyzes transcript to detect emergency type and extract details using GPT.
    """
    prompt = f"""
    Analyze the following emergency transcript: "{transcript}"
    
    Extract:
    1. Emergency Type (e.g., Accident, Heart Attack, Fire, Other)
    2. Severity (High, Medium, Low)
    3. Key Details (patient status, number of victims, etc.)
    
    Format the response as JSON.
    """
    
    try:
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "system", "content": "You are a professional emergency dispatcher AI."},
                      {"role": "user", "content": prompt}],
            response_format={ "type": "json_object" }
        )
        return response.choices[0].message.content
    except Exception as e:
        print(f"Analysis error: {e}")
        return {"error": "Failed to analyze voice data"}
