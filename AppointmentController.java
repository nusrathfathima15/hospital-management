package com.hospital.backend.controller;

import com.hospital.backend.model.Appointment;
import com.hospital.backend.repository.AppointmentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    // 🔹 Create Appointment (From Appointment.jsx)
    @PostMapping
    public Appointment createAppointment(@RequestBody Appointment appointment) {

        appointment.setDiagnosis(null);
        appointment.setPrescription(null);
        appointment.setNotes(null);

        return appointmentRepository.save(appointment);
    }

    
    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    @PutMapping("/{id}")
    public Appointment updateMedicalDetails(
            @PathVariable Long id,
            @RequestBody Appointment updated) {

        Appointment appointment = appointmentRepository.findById(id).orElseThrow();

        appointment.setDiagnosis(updated.getDiagnosis());
        appointment.setPrescription(updated.getPrescription());
        appointment.setNotes(updated.getNotes());

        return appointmentRepository.save(appointment);
    }
}