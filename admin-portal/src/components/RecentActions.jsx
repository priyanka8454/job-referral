export default function RecentActions() {
  return (
    <div className="bg-white rounded-md p-4 shadow border">
      <h2 className="font-semibold mb-3">Recent Actions</h2>
      <div className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between">
          <span>UI Designer at Figma</span>
          <span className="text-green-600">Approved</span>
        </div>
        <div className="flex justify-between">
          <span>DevOps Engineer at AWS</span>
          <span className="text-red-600">Rejected</span>
        </div>
      </div>
    </div>
  );
}
