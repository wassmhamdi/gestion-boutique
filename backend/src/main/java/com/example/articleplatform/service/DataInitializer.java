package com.example.articleplatform.service;

import com.example.articleplatform.model.Role;
import com.example.articleplatform.model.User;
import com.example.articleplatform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize Admin User
        if (!userRepository.existsByUsername("admin")) {
            User user = new User("admin", "admin@example.com", encoder.encode("password"));
            Set<Role> roles = new HashSet<>();
            roles.add(Role.ROLE_ADMIN);
            roles.add(Role.ROLE_USER);
            user.setRoles(roles);
            userRepository.save(user);
        }
    }
}
