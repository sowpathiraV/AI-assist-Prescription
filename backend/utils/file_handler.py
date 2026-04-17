import uuid
from pathlib import Path

from werkzeug.utils import secure_filename


def generate_unique_filename(filename):
    safe_name = secure_filename(filename)
    suffix = Path(safe_name).suffix.lower()
    stem = Path(safe_name).stem
    return f"{stem}_{uuid.uuid4().hex}{suffix}"
