import pandas as pd
from app.model_loader import model, scaler, label_encoder

# Load second dataset
food_df = pd.read_csv("data/food_nutrition_dataset.csv")

FEATURES = [
    "Calories",
    "Total Fat",
    "Saturated Fat",
    "Cholesterol",
    "Sodium",
    "Total Carbohydrate",
    "Dietary Fiber",
    "Sugars",
    "Protein"
]

def predict_food(food_name: str):
    food_name = food_name.lower()

    row = food_df[food_df["Food"].str.lower().str.contains(food_name)]

    if row.empty:
        return None

    # Fix mismatch
    row = row.rename(columns={"Total Carbohydrates": "Total Carbohydrate"})

    X_input = row[FEATURES]

    # Apply scaler
    X_scaled = scaler.transform(X_input)

    pred = model.predict(X_scaled)
    label = label_encoder.inverse_transform(pred)

    return label[0]