from datetime import datetime, timedelta
from pathlib import Path


def ensure_storage_directories(config):
    for folder_key in ["UPLOAD_FOLDER", "PROCESSED_FOLDER", "OUTPUT_FOLDER", "TEMP_FOLDER"]:
        Path(config[folder_key]).mkdir(parents=True, exist_ok=True)


def cleanup_old_files(config):
    retention_cutoff = datetime.utcnow() - timedelta(hours=config["FILE_RETENTION_HOURS"])
    for folder_key in ["TEMP_FOLDER", "PROCESSED_FOLDER"]:
        folder = Path(config[folder_key])
        if not folder.exists():
            continue
        for item in folder.iterdir():
            try:
                modified_time = datetime.utcfromtimestamp(item.stat().st_mtime)
                if modified_time < retention_cutoff and item.is_file():
                    item.unlink(missing_ok=True)
            except OSError:
                continue
