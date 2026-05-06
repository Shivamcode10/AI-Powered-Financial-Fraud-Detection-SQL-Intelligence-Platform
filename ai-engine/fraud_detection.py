import pandas as pd

print("AI Fraud Detection Engine Started")

# Load Dataset
data = pd.read_csv("transaction_dataset.csv")

# Detect High Value Fraud Transactions
fraud_transactions = data[
    data["amount"] > 50000
]

print("\nSuspicious Transactions:\n")

print(fraud_transactions)

# Save Fraud Report
fraud_transactions.to_csv(
    "fraud_detected_output.csv",
    index=False
)

print("\nFraud report generated successfully")