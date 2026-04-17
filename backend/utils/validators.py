from pathlib import Path


ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".bmp", ".tif", ".tiff"}


def allowed_file(filename):
    return Path(filename).suffix.lower() in ALLOWED_EXTENSIONS


def validate_password(password):
    if len(password) < 8:
        return "Password must be at least 8 characters long."
    if password.lower() == password or password.upper() == password:
        return "Password must include both uppercase and lowercase letters."
    if not any(char.isdigit() for char in password):
        return "Password must include at least one number."
    return None
