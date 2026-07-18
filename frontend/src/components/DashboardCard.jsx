function DashboardCard({ title, value }) {
  const getIcon = () => {
    if (title.toLowerCase().includes("user")) return "👥";
    if (title.toLowerCase().includes("store")) return "🏪";
    if (title.toLowerCase().includes("rating")) return "⭐";
    return "📊";
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">
            {title}
          </p>

          <h2 className="text-4xl font-bold text-gray-800 mt-3">
            {value}
          </h2>
        </div>

        <div className="text-5xl">
          {getIcon()}
        </div>
      </div>
    </div>
  );
}

export default DashboardCard;