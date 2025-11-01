from pydantic import BaseModel
from fastapi import UploadFile

class RagInputMessage(BaseModel):
    message: str
    file: UploadFile