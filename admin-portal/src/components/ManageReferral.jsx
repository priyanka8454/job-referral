import JobCard from "./JobCard";

export default function ManageReferral() {
  return (
    <div className="bg-white rounded-md p-4 shadow border">
      <h2 className="font-semibold mb-4">Manage Referral Postings</h2>
      <form className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <input type="text" placeholder="Job Title" className="border rounded p-2 w-full" />
          <input type="text" placeholder="Company" className="border rounded p-2 w-full" />
        </div>
        <textarea placeholder="Description" className="border rounded p-2 w-full h-20"></textarea>
        <div className="grid grid-cols-2 gap-2">
          <input type="text" placeholder="Location" className="border rounded p-2 w-full" />
          <input type="text" placeholder="Skills Required" className="border rounded p-2 w-full" />
        </div>
        <div className="flex gap-2">
          <button type="button" className="bg-black text-white px-4 py-2 rounded-md">
            Save Posting
          </button>
          <button type="button" className="border px-4 py-2 rounded-md">Cancel</button>
        </div>
      </form>

      {/* Example Job */}
      <JobCard />
    </div>
  );
}
