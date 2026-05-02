package com.hospital.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hospital.backend.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByRegistrationId(String registrationId);
}