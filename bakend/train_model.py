import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier


# Load dataset

data = pd.read_csv("heart.csv")


# Features and target

X = data.drop("target", axis=1)

y = data["target"]



# Split data

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)



# Model

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)


model.fit(
    X_train,
    y_train
)



# Create models folder

os.makedirs(
    "models",
    exist_ok=True
)



# Save model

joblib.dump(
    model,
    "models/model.pkl"
)



print("✅ Model saved successfully")