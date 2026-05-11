export default function Pagination() {
  return (
    <div className="flex items-center gap-3 mt-10">

      <button className="w-10 h-10 rounded-full bg-gray-100">
        ←
      </button>

      {[1, 2, 3, 6].map((item) => (
        <button
          key={item}
          className={`w-10 h-10 rounded-full ${
            item === 2
              ? "bg-emerald-500 text-white"
              : "bg-gray-100"
          }`}
        >
          {item}
        </button>
      ))}

      <span>...</span>

      <button className="w-10 h-10 rounded-full bg-gray-100">
        →
      </button>
    </div>
  );
}