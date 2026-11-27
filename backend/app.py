from fastapi import FastAPI, UploadFile, File
from pathlib import Path
import shutil

from inference.predict import predict


app = FastAPI(
    title="Genetic Eye Disease Detection API",
    version="1.0.0"
)


@app.get("/health")
def health_check():
    return {
        "status": "ok"
    }


@app.post("/predict")
async def predict_image(file: UploadFile = File(...)):

    temp_dir = Path("temp")
    temp_dir.mkdir(exist_ok=True)

    image_path = temp_dir / file.filename

    with open(image_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        result = predict(image_path)

        return result

    finally:
        if image_path.exists():
            image_path.unlink()