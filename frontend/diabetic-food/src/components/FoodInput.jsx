import { useState } from "react";
import { predictFood } from "../services/api";

export default function FoodInput({ onResult }) {
  const [food, setFood] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!food) return;

    try {
      const res = await predictFood(food);

      onResult(res.data); 

    } catch (error) {
      console.error(error);

      onResult({
        food: food,
        prediction: "Error ❌"
      });
    }

    setFood("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        value={food}
        onChange={(e) => setFood(e.target.value)}
        placeholder="Enter food name"
        className="border p-2 rounded w-full"
      />
      <button className="bg-blue-500 text-white px-4 rounded">
        Predict
      </button>
    </form>
  );
}