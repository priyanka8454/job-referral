export default function Approvals() {
  return (
    <div className="bg-white rounded-md p-4 shadow border">
      <h2 className="font-semibold mb-3">Approve & Verify Jobs</h2>
      <p className="text-sm text-gray-500 mb-2">3 pending</p>

      {/* Card 1 */}
      <div className="border rounded-md p-3 mb-3">
        <h3 className="font-semibold">Full Stack Developer</h3>
        <p className="text-sm text-gray-500">Netflix • Los Angeles, CA</p>
        <p className="text-xs text-gray-400 mt-1">Submitted by: john.doe@email.com</p>
        <div className="flex gap-2 mt-2">
          <button className="bg-black text-white px-3 py-1 rounded-md text-sm">Approve</button>
          <button className="border px-3 py-1 rounded-md text-sm">Reject</button>
          <button className="text-sm underline">View</button>
        </div>
      </div>

      {/* Card 2 */}
      <div className="border rounded-md p-3">
        <h3 className="font-semibold">Product Manager</h3>
        <p className="text-sm text-gray-500">Spotify • New York, NY</p>
        <p className="text-xs text-gray-400 mt-1">Submitted by: jane.smith@email.com</p>
        <div className="flex gap-2 mt-2">
          <button className="bg-black text-white px-3 py-1 rounded-md text-sm">Approve</button>
          <button className="border px-3 py-1 rounded-md text-sm">Reject</button>
          <button className="text-sm underline">View</button>
        </div>
      </div>
    </div>
  );
}
