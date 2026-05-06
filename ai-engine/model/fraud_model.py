import pandas as pd
from sklearn.ensemble import IsolationForest

print("AI Fraud Model Started")

# Load Dataset
data = pd.read_csv("../transaction_dataset.csv")

# Select Features
features = data[["amount"]]

# Train Isolation Forest Model
model = IsolationForest(
    contamination=0.05,
    random_state=42
)

model.fit(features)

# Predict Fraud
data["fraud_prediction"] = model.predict(features)

# Convert Predictions
data["fraud_prediction"] = data[
    "fraud_prediction"
].map({
    1: "NORMAL",
    -1: "FRAUD"
})

print(data.head())

# Save Predictions
data.to_csv(
    "fraud_predictions.csv",
    index=False
)

print("Fraud prediction completed successfully")