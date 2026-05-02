package com.hospital.backend.controller;

import com.hospital.backend.model.User;
import com.hospital.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    
    @PostMapping("/register")
    public String register(@RequestBody User user) {

        if (userRepository.findByRegistrationId(user.getRegistrationId()).isPresent()) {
            return "User already exists!";
        }

        userRepository.save(user);
        return "Registration Successful!";
    }

    
    @PostMapping("/login")
    public String login(@RequestBody User loginUser) {

        User user = userRepository.findByRegistrationId(loginUser.getRegistrationId()).orElse(null);
        if (user != null && user.getPassword().equals(loginUser.getPassword())) {
            return "Login Successful!";
        }

        return "Invalid Credentials!";
    }
}