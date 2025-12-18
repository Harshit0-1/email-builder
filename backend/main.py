from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class EmailRequest(BaseModel):
    topic: str
    tone: str


from fastapi.responses import StreamingResponse


@app.post("/generate-email")
async def generate_email(request: EmailRequest):
    try:
        model = ChatGoogleGenerativeAI(model="gemini-2.5-flash")
        prompt = f"""
        Write a professional email in HTML format.
        Topic: {request.topic}
        Tone: {request.tone}
        
        Requirements:
        1. Create a **modern, creative, and visually striking HTML email template**.
        2. **CRITICAL: Use INLINE CSS for ALL styling.** Do not use `<style>` blocks or external stylesheets. This is required for the email to render correctly when pasted into email clients.
        3. Use a **card-based layout** with a clean white background and a subtle shadow, centered on a light gray background.
        4. Include a **Hero Section** at the top with a creative placeholder image (use 'https://via.placeholder.com/600x200?text=Creative+Header').
        5. Place the company logo ('https://via.placeholder.com/150x50?text=Harshit+Jain') prominently at the top or within the hero section.
        6. Use **styled buttons** (e.g., rounded corners, blue background #2563eb, white text) for any calls to action.
        7. Use professional typography (sans-serif fonts like Arial, Helvetica, or Roboto).
        8. Ensure the company name "Harshit Jain" is mentioned in the footer or signature.
        9. Return ONLY the HTML code, no markdown code blocks.
        """

        async def generate():
            async for chunk in model.astream(prompt):
                yield chunk.content

        return StreamingResponse(generate(), media_type="text/plain")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/health")
async def health_check():
    return {"status": "ok"}
