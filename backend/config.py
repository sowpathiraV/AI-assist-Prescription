import os
from datetime import timedelta
from pathlib import Path


APP_DIR = Path(__file__).resolve().parent
BASE_DIR = APP_DIR.parent


def _resolve_database_uri() -> str:
    database_url = os.getenv("DATABASE_URL")

    if not database_url:
        db_path = APP_DIR / "database" / "app.db"
        db_path.parent.mkdir(parents=True, exist_ok=True)
        return f"sqlite:///{db_path.as_posix()}"

    if database_url.startswith("sqlite:///"):
        raw_path = database_url.removeprefix("sqlite:///")
        db_path = Path(raw_path)

        if not db_path.is_absolute():
            normalized_parts = [part for part in db_path.parts if part not in ("", ".")]
            if normalized_parts[:1] == ["backend"]:
                normalized_parts = normalized_parts[1:]
            db_path = APP_DIR.joinpath(*normalized_parts)

        db_path.parent.mkdir(parents=True, exist_ok=True)
        return f"sqlite:///{db_path.resolve().as_posix()}"

    return database_url


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "super-secret-change-me")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "jwt-secret-change-me")
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=int(os.getenv("JWT_EXP_HOURS", "8")))

    PORT = int(os.getenv("PORT", "5000"))
    DEBUG = os.getenv("DEBUG", "false").lower() == "true"
    MAX_CONTENT_LENGTH = int(os.getenv("MAX_FILE_SIZE_MB", "5")) * 1024 * 1024
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_DATABASE_URI = _resolve_database_uri()

    STORAGE_ROOT = BASE_DIR
    UPLOAD_FOLDER = str(BASE_DIR / "uploads")
    PROCESSED_FOLDER = str(BASE_DIR / "processed")
    OUTPUT_FOLDER = str(BASE_DIR / "outputs")
    TEMP_FOLDER = str(BASE_DIR / "temp")
    FILE_RETENTION_HOURS = int(os.getenv("FILE_RETENTION_HOURS", "48"))

    OCR_MODE = os.getenv("OCR_MODE", "mock")
    DRUG_API_MODE = os.getenv("DRUG_API_MODE", "mock")
    DRUGBANK_API_KEY = os.getenv("DRUGBANK_API_KEY", "")
    TROCR_MODEL_NAME = os.getenv("TROCR_MODEL_NAME", "microsoft/trocr-base-handwritten")


class DevelopmentConfig(Config):
    DEBUG = True


class ProductionConfig(Config):
    DEBUG = False


config_by_name = {
    "development": DevelopmentConfig,
    "production": ProductionConfig,
}
