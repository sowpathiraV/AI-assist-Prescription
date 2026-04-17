import os

from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate

from config import config_by_name
from database import db
from routes.auth import auth_bp
from routes.drug import drug_bp
from routes.prescription import prescription_bp
from utils.storage import cleanup_old_files, ensure_storage_directories


jwt = JWTManager()
migrate = Migrate()


def create_app():
    app = Flask(__name__)

    config_name = os.getenv("FLASK_ENV", "development")
    app.config.from_object(config_by_name[config_name])

    ensure_storage_directories(app.config)
    cleanup_old_files(app.config)

    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)
    CORS(app, resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}})

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(prescription_bp, url_prefix="/api/prescription")
    app.register_blueprint(drug_bp, url_prefix="/api/drug")

    @app.get("/api/health")
    def health_check():
        return jsonify({"status": "ok", "message": "Prescription digitization API is running."})

    @app.errorhandler(413)
    def payload_too_large(_error):
        return jsonify({"message": "Uploaded file exceeds the maximum allowed size."}), 413

    @app.errorhandler(404)
    def not_found(_error):
        return jsonify({"message": "Resource not found."}), 404

    @app.errorhandler(500)
    def internal_error(_error):
        return jsonify({"message": "An unexpected server error occurred."}), 500

    with app.app_context():
        db.create_all()

    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=app.config["PORT"], debug=app.config["DEBUG"])
