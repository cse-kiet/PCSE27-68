from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "best_model.pth"
CONFIG_PATH = BASE_DIR / "config" / "final_model_config.json"
import json
import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image


# --------------------------------------------------
# Paths
# --------------------------------------------------

MODEL_PATH = BASE_DIR / "models" / "best_model.pth"
CONFIG_PATH = BASE_DIR / "config" / "final_model_config.json"


# --------------------------------------------------
# Device
# --------------------------------------------------

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")


# --------------------------------------------------
# Load configuration
# --------------------------------------------------

with open(CONFIG_PATH, "r") as f:
    config = json.load(f)

classes = config["classes"]
num_classes = len(classes)

input_size = config["input_size"]

mean = config["normalization"]["mean"]
std = config["normalization"]["std"]


# --------------------------------------------------
# Create the exact trained model
# --------------------------------------------------

model = models.efficientnet_b0(
    weights=None
)

in_features = model.classifier[1].in_features

model.classifier[1] = nn.Linear(
    in_features,
    num_classes
)


# --------------------------------------------------
# Load trained weights
# --------------------------------------------------

checkpoint = torch.load(
    MODEL_PATH,
    map_location=DEVICE
)

# Handles both normal state_dict and checkpoint dictionaries
if "model_state_dict" in checkpoint:
    model.load_state_dict(checkpoint["model_state_dict"])
elif "state_dict" in checkpoint:
    model.load_state_dict(checkpoint["state_dict"])
else:
    model.load_state_dict(checkpoint)

model.to(DEVICE)
model.eval()


# --------------------------------------------------
# Inference preprocessing
# --------------------------------------------------

transform = transforms.Compose([
    transforms.Grayscale(num_output_channels=3),
    transforms.Resize((input_size, input_size)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=mean,
        std=std
    )
])


# --------------------------------------------------
# Prediction function
# --------------------------------------------------

def predict(image_path):

    image = Image.open(image_path).convert("L")

    image = transform(image)

    # Add batch dimension
    image = image.unsqueeze(0)

    image = image.to(DEVICE)

    with torch.no_grad():

        outputs = model(image)

        probabilities = torch.softmax(outputs, dim=1)

        confidence, predicted_idx = torch.max(
            probabilities,
            dim=1
        )

    predicted_class = classes[predicted_idx.item()]

    return {
        "predicted_class": predicted_class,
        "confidence": float(confidence.item())
    }


# --------------------------------------------------
# Test from terminal
# --------------------------------------------------

if __name__ == "__main__":

    image_path = input("Enter image path: ")

    result = predict(image_path)

    print("\nPrediction:")
    print("Class:", result["predicted_class"])
    print("Confidence:", f"{result['confidence'] * 100:.2f}%")