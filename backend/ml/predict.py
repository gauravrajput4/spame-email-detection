import torch
from transformers import BertTokenizer, BertForSequenceClassification
import os

MODEL_DIR = os.path.join(os.path.dirname(__file__), "spam_model")

# Lazy loading of model to avoid slow startup if not needed immediately
model = None
tokenizer = None

def load_model():
    global model, tokenizer
    if model is None or tokenizer is None:
        try:
            tokenizer = BertTokenizer.from_pretrained(MODEL_DIR)
            model = BertForSequenceClassification.from_pretrained(MODEL_DIR)
            model.eval()
        except Exception as e:
            print(f"Model not found at {MODEL_DIR}. Please train the model first.")
            # Fallback for demonstration if model is not trained
            tokenizer = BertTokenizer.from_pretrained("bert-base-uncased")
            model = BertForSequenceClassification.from_pretrained("bert-base-uncased", num_labels=2)
            model.eval()

def predict_spam(text: str):
    load_model()
    inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True, max_length=512)
    with torch.no_grad():
        outputs = model(**inputs)
        probs = torch.nn.functional.softmax(outputs.logits, dim=-1)
        confidence, predicted_class = torch.max(probs, dim=-1)
        
    label = "Spam" if predicted_class.item() == 1 else "Not Spam"
    return label, confidence.item()
