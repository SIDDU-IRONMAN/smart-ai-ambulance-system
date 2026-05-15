from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.services import voice_ai
import shutil
import os
import uuid

app = FastAPI(title="RapidAid Voice AI Service")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/voice-emergency")
async def process_voice_emergency(file: UploadFile = File(...)):
    """
    Receives voice recording, transcribes it, and extracts emergency metadata.
    """
    # 1. Save temporary audio file
    temp_filename = f"temp_{uuid.uuid4()}.wav"
    with open(temp_filename, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        # 2. Transcribe using Whisper
        transcript = await voice_ai.transcribe_audio(temp_filename)
        
        if not transcript:
            raise HTTPException(status_code=400, detail="Could not transcribe audio")
            
        # 3. Analyze using GPT
        analysis = await voice_ai.analyze_emergency(transcript)
        
        return {
            "transcript": transcript,
            "analysis": analysis,
            "status": "processed"
        }
    finally:
        # 4. Clean up
        if os.path.exists(temp_filename):
            os.remove(temp_filename)

@app.get("/health")
async def health():
    return {"status": "healthy", "service": "ai-engine"}
