export default function PredictionResult({ data }) {
  return (
    <div className="bg-white p-4 rounded shadow">

      <p className="text-sm text-gray-400">
        Predicted at {new Date().toLocaleTimeString()}
      </p>

      <h2 className="text-lg font-semibold">
        {data.food}
      </h2>

      <p className="text-xl font-bold text-green-600">
        {data.prediction}
      </p>

    </div>
  );
}