from fastapi import APIRouter, UploadFile
from fastapi.params import Form, File
from schemas.chat_schema import RagInputMessage
import services.chat_service as chat_service

router = APIRouter()

@router.post("/rag-chat")
async def rag_chat(
    file: UploadFile = File(...),
    message: str = Form(default="")):
    print(f"Received RAG chat request with message: {message} and file: {file.filename}")
    request = RagInputMessage(message=message, file=file)
    response = await chat_service.generate_rag_response(request)
    return {"response": response}