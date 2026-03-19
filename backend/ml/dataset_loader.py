import pandas as pd
import os

def load_dataset(filepath: str):
    """
    Loads a dataset. Assumes CSV format with 'text' and 'label' columns.
    label: 1 for spam, 0 for ham.
    """
    if not os.path.exists(filepath):
        raise FileNotFoundError(f"Dataset not found at {filepath}")
    
    df = pd.read_csv(filepath)
    if 'text' not in df.columns or 'label' not in df.columns:
        raise ValueError("Dataset must contain 'text' and 'label' columns")
    
    return df['text'].tolist(), df['label'].tolist()
