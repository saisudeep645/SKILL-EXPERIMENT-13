package com.example.fullstack.config;

import com.example.fullstack.model.User;
import com.example.fullstack.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        // Only initialize if database is empty
        if (userRepository.count() == 0) {
            System.out.println("Initializing database with sample data...");
            
            User user1 = new User();
            user1.setName("John Doe");
            user1.setEmail("john@example.com");
            userRepository.save(user1);
            
            User user2 = new User();
            user2.setName("Jane Smith");
            user2.setEmail("jane@example.com");
            userRepository.save(user2);
            
            User user3 = new User();
            user3.setName("Bob Johnson");
            user3.setEmail("bob@example.com");
            userRepository.save(user3);
            
            System.out.println("Sample data initialized successfully!");
        } else {
            System.out.println("Database already contains data. Skipping initialization.");
        }
    }
}
