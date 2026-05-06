import pandas as pd

print("Risk Scoring Engine Started")

data = pd.read_csv("transaction_dataset.csv")

def calculate_risk(amount):

    if amount > 70000:
        return "HIGH"

    if amount > 30000:
        return "MEDIUM"

    return "LOW"

data["risk_level"] = data["amount"].apply(calculate_risk)

print(data.head())