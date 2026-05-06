import pandas as pd

print("Anomaly Detection Started")

data = pd.read_csv("transaction_dataset.csv")

average_amount = data["amount"].mean()

anomalies = data[
    data["amount"] > average_amount * 2
]

print(anomalies)