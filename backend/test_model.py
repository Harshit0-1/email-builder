from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv
import asyncio
import os

load_dotenv()

async def test_model():
    try:
        print(f"Testing with API Key: {os.getenv('GOOGLE_API_KEY')[:5]}...")
        model = ChatGoogleGenerativeAI(model="gemini-2.5-flash")
        print("Model initialized. Generating...")
        async for chunk in model.astream("Hello"):
            print(chunk.content, end="", flush=True)
        print("\nSuccess!")
    except Exception as e:
        print(f"\nError: {e}")

if __name__ == "__main__":
    asyncio.run(test_model())
