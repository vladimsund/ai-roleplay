from fastapi import APIRouter, HTTPException, Depends
from app.schemas.message import MessageRequest, MessageResponse
from app.services.llm import OllamaService

router = APIRouter()

def get_ollama_service() -> OllamaService:
    return OllamaService()

@router.post("/generate", response_model=MessageResponse)
async def generate(
    request: MessageRequest, 
    service: OllamaService = Depends(get_ollama_service)
):
    return await service.generate_text(request.text)
