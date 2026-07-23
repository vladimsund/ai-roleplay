import os

from app.config import settings
from ollama import AsyncClient
from app.schemas.message import MessageResponse

class OllamaService:
    def __init__(self):
        self.model_name = settings.OLLAMA_MODEL
        self.client = AsyncClient(host=settings.OLLAMA_HOST)

    async def generate_text(self, text: str) -> MessageResponse:
        ollama_response = await self.client.chat(
            model=self.model_name,
            messages=[{'role': 'user', 'content': text}],
        )
        ai_text = ollama_response.message.content

        return MessageResponse(response=ai_text)
