import React, { useState } from "react";

function Appointment() {

  const [appointmentData, setAppointmentData] = useState({
    patientName: "",
    doctor: "",
    dateTime: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Sending:", appointmentData); // 👈 DEBUG

    fetch("http://localhost:8080/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appointmentData)
    })
      .then(res => res.json())
      .then(data => {
        console.log("Saved:", data);
        alert("Appointment Created Successfully");
      })
      .catch(err => console.error(err));

    setAppointmentData({
      patientName: "",
      doctor: "",
      dateTime: ""
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Create Appointment</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          placeholder="Patient Name"
          value={appointmentData.patientName}
          onChange={(e) =>
            setAppointmentData({
              ...appointmentData,
              patientName: e.target.value
            })
          }
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="text"
          placeholder="Doctor"
          value={appointmentData.doctor}
          onChange={(e) =>
            setAppointmentData({
              ...appointmentData,
              doctor: e.target.value
            })
          }
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="datetime-local"
          value={appointmentData.dateTime}
          onChange={(e) =>
            setAppointmentData({
              ...appointmentData,
              dateTime: e.target.value
            })
          }
          className="border p-2 w-full rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded"
        >
          Submit
        </button>

      </form>
    </div>
  );
}

export default Appointment;