from fastapi import UploadFile
from schemas.chat_schema import RagInputMessage
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

client = OpenAI(
        api_key=os.getenv("API_ROUTER_KEY"),
        base_url=os.getenv("OPENAI_API_BASE_URL")
)
    
async def generate_rag_response(request: RagInputMessage) -> str:
    file_content = await request.file.read()
    file_text = file_content.decode("utf-8")
    try:
        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b:free",
            messages=[
                {
                    "role": "system",
                    "content": request.message,
                },
                {
                    "role": "user", 
                    "content": file_text
                },
            ],
        )
        return completion.choices[0].message.content
    except Exception as e:
        print(f"Error generating RAG response: {e}")
        return ""