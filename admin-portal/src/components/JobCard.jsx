export default function JobCard() {
  return (
    <div className="border rounded-md p-3 mt-4 flex justify-between items-start">
      <div>
        <h3 className="font-semibold">Senior Backend Engineer</h3>
        <p className="text-sm text-gray-500">Amazon • Remote</p>
        <span className="inline-block text-xs mt-2 bg-green-100 text-green-700 px-2 py-1 rounded">
          Active
        </span>
      </div>
      <div className="flex gap-2 text-gray-500">
        ✏️ 📄
      </div>
    </div>
  );
}
