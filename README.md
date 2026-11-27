
# Deep Learning Models for Early Detection of Genetic Eye Diseases

## Overview

This project explores the application of deep learning techniques for classifying retinal images associated with genetic eye diseases.

Three deep learning architectures were implemented, trained, and evaluated:

- ResNet-50
- EfficientNet-B0
- Vision Transformer (ViT)

The models were compared using classification metrics, and EfficientNet-B0 was selected based on its experimental performance. The selected model was integrated into a backend inference system and connected to a frontend application to enable image-based predictions.

The project demonstrates the complete workflow of a deep learning application, including dataset preparation, preprocessing, model training, evaluation, inference, backend development, and frontend integration.

---

## Objectives

- Explore deep learning techniques for retinal image classification.
- Compare CNN-based and transformer-based architectures.
- Evaluate models using Accuracy, Precision, Recall, and F1-score.
- Identify the best-performing model under the experimental setup.
- Develop an image prediction backend using FastAPI.
- Integrate the trained model with a frontend application.
- Demonstrate the complete image-to-prediction workflow.

---

## Models Implemented

### 1. ResNet-50

ResNet-50 is a deep convolutional neural network that uses residual connections to improve the training of deeper networks.

It was selected as a baseline architecture because of its established performance in image classification and strong feature extraction capabilities.

### 2. EfficientNet-B0

EfficientNet-B0 is an efficient convolutional neural network architecture designed to balance model performance and computational requirements.

It was selected because of its efficiency and suitability for image classification tasks with limited computational resources.

### 3. Vision Transformer (ViT)

Vision Transformer applies transformer-based techniques to image classification.

Instead of relying primarily on convolutional operations, ViT divides an image into patches and uses attention mechanisms to learn relationships between different image regions.

It was included to compare transformer-based approaches with conventional CNN architectures.

---

## Dataset

The project uses the **Eye2Gene Synthetic FAF Dataset**.

### Dataset Information

| Property | Value |
|---|---|
| Total Images | 1,000 |
| Number of Classes | 10 |
| Images per Class | 100 |
| Original Image Resolution | 512 × 512 |
| Image Format | Grayscale |
| Dataset Type | Synthetic |

### Classes

The dataset contains the following categories:

- ABCA4
- BEST1
- EFEMP1
- EYS
- MYO7A
- PRPH2
- RPGR
- RS1
- TIMP3
- USH2A

### Dataset Split

The dataset was divided into:

| Subset | Percentage | Images |
|---|---:|---:|
| Training | 70% | 700 |
| Validation | 15% | 150 |
| Testing | 15% | 150 |
| **Total** | **100%** | **1,000** |

The training set was used to train the models.

The validation set was used to monitor model performance and select the best-performing checkpoints.

The test set was used for final model evaluation.

---

## Data Preprocessing

The following preprocessing steps were applied:

1. Loading the grayscale images.
2. Converting grayscale images into three-channel representations.
3. Resizing images to `224 × 224`.
4. Converting images into tensors.
5. Normalizing image values using the preprocessing configuration compatible with the pretrained models.

### Data Augmentation

During training, data augmentation techniques were applied to introduce variation into the dataset.

These included:

- Random resized cropping
- Horizontal flipping
- Rotation
- Brightness adjustment
- Contrast adjustment

Augmentation was applied during training to improve generalization and reduce overfitting.

Validation, testing, and inference used deterministic preprocessing.

---

## Training Methodology

Transfer learning was used to adapt pretrained architectures to the project's ten-class classification task.

The general workflow was:

1. Load the pretrained architecture.
2. Modify the classification layer for ten output classes.
3. Prepare the training and validation datasets.
4. Train the model.
5. Monitor validation performance.
6. Save the best-performing checkpoint.
7. Evaluate the selected model on the test dataset.

Model selection was based on validation performance, particularly Macro F1-score.

---

## Model Evaluation

The models were evaluated using:

- Accuracy
- Precision
- Recall
- Macro F1-score
- Weighted F1-score
- Training Time

### Experimental Results

| Model | Accuracy | Macro Precision | Macro Recall | Macro F1 | Weighted F1 | Training Time |
|---|---:|---:|---:|---:|---:|---:|
| ResNet-50 | 93.33% | 94.65% | 93.33% | 93.39% | 93.39% | 127.26 sec |
| EfficientNet-B0 | **97.33%** | **97.71%** | **97.33%** | **97.36%** | **97.36%** | **80.00 sec** |
| Vision Transformer | 20.67% | 14.61% | 20.67% | 14.34% | 14.34% | 188.91 sec |

### Selected Model

**EfficientNet-B0** was selected for application integration based on its validation performance.

It demonstrated the strongest performance in the reported experiments and had the shortest observed training time among the evaluated models.

---

## Technology Stack

### Machine Learning

- Python
- PyTorch
- Torchvision
- NumPy
- Pillow
- Scikit-learn

### Backend

- FastAPI
- Uvicorn
- Python
- PyTorch

### Frontend

- React
- Vite
- JavaScript

### Development and Deployment Tools

- Git
- GitHub
- Visual Studio Code
- Kaggle

---

## Application Architecture

The application follows a frontend-backend architecture.

```text
                USER
                 |
                 v
          FRONTEND APPLICATION
             React + Vite
                 |
                 | HTTP Request
                 v
           FASTAPI BACKEND
                 |
                 v
         IMAGE PREPROCESSING
                 |
                 v
         EFFICIENTNET-B0 MODEL
                 |
                 v
          MODEL PREDICTION
                 |
                 v
        PREDICTION + CONFIDENCE
                 |
                 v
           JSON RESPONSE
                 |
                 v
          FRONTEND DISPLAY
```

---

## Prediction Workflow

When a user uploads an image, the following steps occur:

1. The user uploads an image through the frontend.
2. The frontend sends the image to the backend.
3. FastAPI receives and validates the uploaded image.
4. The backend applies the required preprocessing.
5. The processed image is converted into a tensor.
6. The tensor is passed to the trained EfficientNet-B0 model.
7. The model generates output scores for the ten classes.
8. Softmax is applied to obtain normalized output values.
9. The predicted class is selected.
10. The backend returns the prediction and confidence information.
11. The frontend displays the result to the user.

---

## Backend API

### Health Endpoint

```http
GET /health
```

Checks whether the backend service is running.

### Prediction Endpoint

```http
POST /predict
```

Accepts an uploaded image and returns the model's prediction.

### Example Response

```json
{
  "prediction": "ABCA4",
  "confidence": 0.97
}
```

*The exact response structure may depend on the implementation.*

---

## Project Structure

```text
Genetic-Eye-Disease-Detection/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── main.py
│   ├── inference/
│   │   ├── predict.py
│   │   └── ...
│   │
│   ├── models/
│   │   └── efficientnet_best.pth
│   │
│   ├── class_mapping.json
│   ├── preprocessing_config.json
│   └── requirements.txt
│
├── training/
│   └── notebooks/
│
├── README.md
└── ...
```

*The structure above represents the logical organization of the project. Actual filenames and directories may differ depending on the final repository structure.*

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd Genetic-Eye-Disease-Detection
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment.

#### Windows

```bash
.venv\Scripts\activate
```

#### Linux/macOS

```bash
source .venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

### 3. Start the Backend

Run the FastAPI application using Uvicorn:

```bash
uvicorn main:app --reload
```

The backend will generally be available at:

```text
http://127.0.0.1:8000
```

### 4. API Documentation

FastAPI provides interactive API documentation.

Open:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at the local address displayed by Vite.

---

## Limitations

- The dataset used is synthetic.
- The dataset is relatively small.
- The models have not been externally validated using independent real-world clinical datasets.
- The system is limited to the ten categories present in the dataset.
- The model does not directly detect genetic mutations.
- The system does not replace clinical diagnosis or professional medical evaluation.
- Predictions for images outside the supported categories may be unreliable.
- The reported experimental performance cannot be assumed to represent real-world clinical performance.

---

## Future Scope

Possible future improvements include:

- Training and evaluating on larger real-world clinical datasets.
- External validation using independent datasets.
- Improving model generalization.
- Evaluating additional deep learning architectures.
- Implementing explainability methods such as Grad-CAM.
- Adding image-quality validation.
- Adding out-of-distribution detection.
- Improving confidence calibration.
- Dockerizing the backend.
- Deploying the application.
- Conducting clinical evaluation before considering practical medical use.

---

## Disclaimer

This project is developed for educational and research purposes.

The model provides experimental image classification predictions based on the dataset used during development. It is not a clinically validated diagnostic system and should not be used for medical diagnosis, treatment decisions, or clinical decision-making.

---

## Conclusion

This project demonstrates the application of deep learning to retinal image classification through the implementation and comparison of ResNet-50, EfficientNet-B0, and Vision Transformer.

EfficientNet-B0 demonstrated the strongest experimental performance under the current setup and was selected for integration into the application.

The project combines machine learning experimentation with backend development and frontend integration, demonstrating the workflow from image preprocessing and model training to real-time inference through an application interface.

---

## Authors

Developed as an academic major project.

**Project Title:** Deep Learning Models for Early Detection of Genetic Eye Diseases
