import { useState } from "react";

function App() {
  const [role, setRole] = useState("Student");

  const [assignments, setAssignments] = useState(() => {
    return JSON.parse(localStorage.getItem("assignments") || "[]");
  });

  const [submissions, setSubmissions] = useState(() => {
    return JSON.parse(localStorage.getItem("submissions") || "{}");
  });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [driveLink, setDriveLink] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [submissionLinks, setSubmissionLinks] = useState({});


  function addAssignment(e) {
  e.preventDefault();

  let updated;

  if (editingId !== null) {
    updated = assignments.map((item) =>
      item.id === editingId
        ? { ...item, title, description, dueDate, driveLink }
        : item
    );

    alert("Assignment Updated Successfully!");
  } else {
    const newAssignment = {
      id: Date.now(),
      title,
      description,
      dueDate,
      driveLink,
    };

    updated = [...assignments, newAssignment];

    alert("Assignment Added Successfully!");
  }

  setAssignments(updated);
  localStorage.setItem("assignments", JSON.stringify(updated));

  setTitle("");
  setDescription("");
  setDueDate("");
  setDriveLink("");
  setEditingId(null);
}
function editAssignment(item) {
  setEditingId(item.id);
  setTitle(item.title);
  setDescription(item.description);
  setDueDate(item.dueDate);
  setDriveLink(item.driveLink);
}

function deleteAssignment(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this assignment?"
  );

  if (!confirmDelete) return;

  const updated = assignments.filter(
    (item) => item.id !== id
  );

  setAssignments(updated);
  localStorage.setItem("assignments", JSON.stringify(updated));

  alert("Assignment Deleted Successfully!");
}

  function submitAssignment(id) {
    const link = submissionLinks[id];

    if (!link || !link.trim()) {
      alert("Please enter your submission link!");
      return;
    }

    try {
      const url = new URL(link);

      if (url.protocol !== "https:" && url.protocol !== "http:") {
        alert("Please enter a valid link!");
        return;
      }

      const updated = {
        ...submissions,
        [id]: {
          link: link.trim(),
          status: "Submitted",
        },
      };

      setSubmissions(updated);
      localStorage.setItem("submissions", JSON.stringify(updated));

      alert("Assignment Submitted Successfully!");
    } catch {
      alert("Please enter a valid URL!");
    }
  }

  function updateStatus(id, status) {
    const updated = {
      ...submissions,
      [id]: {
        ...submissions[id],
        status,
      },
    };

    setSubmissions(updated);
    localStorage.setItem("submissions", JSON.stringify(updated));

    alert(`Assignment ${status}!`);
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-blue-700 text-white p-6">
        <h1 className="text-3xl font-bold">
          Joineazy Dashboard
        </h1>
        <p>Assignment & Review System</p>
      </header>

      <main className="max-w-5xl mx-auto p-6">

        <h2 className="text-2xl font-bold mb-5">
          Welcome to Joineazy!
        </h2>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-bold mb-4">Select Your Role</h3>

        <button
        onClick={()=>
          setRole("Student")}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg mr-3">
            Student
          </button>
          <button
        onClick={()=>
          setRole("Admin")}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Admin
          </button>

          <p className="mt-4">
            Selected Role: <b>{role}</b>
          </p>
        </div>

        {/* ADMIN DASHBOARD */}

        {role === "Admin" && (
          <div className="bg-white p-6 mt-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold text-purple-700 mb-5">
              Admin Dashboard
            </h2>

            <h3 className="text-lg font-semibold mb-4">
              Create New Assignment
            </h3>

            <form onSubmit={addAssignment} className="space-y-4">

              <input
                type="text"
                placeholder="Assignment Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                placeholder="Assignment Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="w-full border p-3 rounded-lg"
              />

              <label className="block font-medium">
                Due Date
              </label>

              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="url"
                placeholder="Google Drive Assignment Link"
                value={driveLink}
                onChange={(e) => setDriveLink(e.target.value)}
                required
                className="w-full border p-3 rounded-lg"
              />

              <button
                type="submit"
                className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800"
              >
                + Add Assignment
              </button>

            </form>

            <h3 className="text-xl font-bold mt-8 mb-4">
              Created Assignments ({assignments.length})
            </h3>

            {assignments.map((item) => (
              <div key={item.id} className="border p-4 rounded-lg mb-3">

                <h4 className="font-bold text-lg">
                  {item.title}
                </h4>

                <p>{item.description}</p>
                <p className="text-gray-600">
                  Due Date: {item.dueDate}
                </p>

                <a
                  href={item.driveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline"
                >
                  Open Drive Link
                </a>

              </div>
            ))}

            {/* STUDENT SUBMISSIONS */}

            <h3 className="text-xl font-bold mt-8 mb-4">
              Student Submissions
            </h3>

            {Object.entries(submissions).length === 0 ? (
              <p className="text-gray-500">
                No submissions yet.
              </p>
            ) : (
              Object.entries(submissions).map(([id, data]) => {

                const assignment = assignments.find(
                  (item) => item.id === Number(id)
                );

                return (
                  <div
                    key={id}
                    className="border p-4 rounded-lg mb-4"
                  >

                    <h4 className="font-bold text-lg">
                      {assignment?.title || "Assignment"}
                    </h4>

                    <p className="mt-2">
                      Status: <b>{data.status}</b>
                    </p>

                    <a
                      href={data.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline block mt-2"
                    >
                      View Student Submission
                    </a>

                    <div className="flex gap-3 mt-4">

                      <button
                        onClick={() => updateStatus(id, "Approved")}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => updateStatus(id, "Rejected")}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg"
                      >
                        Reject
                      </button>

                    </div>

                  </div>
                );
              })
            )}

          </div>
        )}

        {/* STUDENT DASHBOARD */}

        {role === "Student" && (
          <div className="bg-white p-6 mt-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold text-blue-700 mb-5">
              Student Dashboard
            </h2>

            <h3 className="text-xl font-semibold mb-4">
              Available Assignments ({assignments.length})
            </h3>

            {assignments.length === 0 ? (
              <p className="text-gray-500">
                No assignments available yet.
              </p>
            ) : (
              assignments.map((item) => (

                <div
                  key={item.id}
                  className="border p-4 rounded-lg mb-4"
                >

                  <h4 className="font-bold text-lg">
                    {item.title}
                  </h4>

                  <p className="mt-2">
                    {item.description}
                  </p>

                  <p className="text-gray-600 mt-2">
                    Due Date: {item.dueDate}
                  </p>

                  <a
                    href={item.driveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline block mt-2"
                  >
                    Open Assignment
                  </a>

                  <p className="mt-3 font-semibold">
                    Status: {submissions[item.id]?.status || "Not Submitted"}
                  </p>

                  {submissions[item.id]?.status !== "Submitted" &&
                   submissions[item.id]?.status !== "Approved" && (
                    <>
                      <input
                        type="url"
                        placeholder="Enter Google Drive Submission Link"
                        value={submissionLinks[item.id] || ""}
                        onChange={(e) =>
                          setSubmissionLinks({
                            ...submissionLinks,
                            [item.id]: e.target.value,
                          })
                        }
                        className="w-full border p-3 rounded-lg mt-3"
                      />

                      <button
                        onClick={() => submitAssignment(item.id)}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-3 hover:bg-blue-700"
                      >
                        Submit Assignment
                      </button>
                    </>
                  )}

                </div>

              ))
            )}

          </div>
        )}

      </main>
    </div>
  );
}

export default App;