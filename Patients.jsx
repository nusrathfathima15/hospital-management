import React, { useEffect, useState } from "react";

function Patients() {
  const [appointments, setAppointments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [formData, setFormData] = useState({
    diagnosis: "",
    prescription: "",
    notes: "",
  });

  // ✅ Fetch appointments
  useEffect(() => {
    fetch("http://localhost:8080/api/appointments")
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ Open edit modal
  const handleEdit = (appointment) => {
    setSelected(appointment);
    setFormData({
      diagnosis: appointment.diagnosis || "",
      prescription: appointment.prescription || "",
      notes: appointment.notes || "",
    });
  };

  // ✅ Update medical details
  const handleUpdate = () => {
    fetch(`http://localhost:8080/api/appointments/${selected.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((updated) => {
        setAppointments(
          appointments.map((a) => (a.id === updated.id ? updated : a))
        );
        setSelected(null);
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Patients Records</h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3">Patient Name</th>
              <th className="p-3">Doctor</th>
              <th className="p-3">Date & Time</th>
              <th className="p-3">Diagnosis</th>
              <th className="p-3">Prescription</th>
              <th className="p-3">Notes</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a) => (
              <tr key={a.id} className="text-center border-t">
                <td className="p-3">{a.patientName}</td>
                <td className="p-3">{a.doctor}</td>
                <td className="p-3">
                  {new Date(a.dateTime).toLocaleString()}
                </td>
                <td className="p-3">{a.diagnosis || "-"}</td>
                <td className="p-3">{a.prescription || "-"}</td>
                <td className="p-3">{a.notes || "-"}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleEdit(a)}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Edit Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96 space-y-3">
            <h3 className="text-lg font-semibold">Update Medical Details</h3>

            <input
              type="text"
              placeholder="Diagnosis"
              value={formData.diagnosis}
              onChange={(e) =>
                setFormData({ ...formData, diagnosis: e.target.value })
              }
              className="border p-2 w-full rounded"
            />

            <input
              type="text"
              placeholder="Prescription"
              value={formData.prescription}
              onChange={(e) =>
                setFormData({ ...formData, prescription: e.target.value })
              }
              className="border p-2 w-full rounded"
            />

            <textarea
              placeholder="Notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="border p-2 w-full rounded"
            />

            <div className="flex justify-between">
              <button
                onClick={() => setSelected(null)}
                className="bg-gray-500 text-white px-3 py-1 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Patients;