from functools import lru_cache
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "RAG Document Q&A"
    API_V1_PREFIX: str = "/api/v1"

    #database
    DATABASE_URL: str = ""

    #LLM
    OPENAI_API_KEY: str = ""
    LLM_MODEL: str = "gemini-2.5-flash"
    EMBEDDING_MODEL: str = "gemini-embedding-001"
    EMBEDDING_DIM: int = 768

    #RAG
    CHUNK_SIZE: int = 500
    CHUNK_OVERLAP: int = 50
    TOP_K: int = 4
    SIMILARITY_THRESHOLD: float = 0.70

    #Upload
    MAX_FILE_SIZE_MB: int = 20
    ALLOWED_EXTENSIONS: set = {".pdf", ".docx", ".txt"}

    class Config:
        env_file = ".env"


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()