package com.ak.ems.config;

import com.ak.ems.entity.Role;
import com.ak.ems.entity.User;
import com.ak.ems.repository.RoleRepository;
import com.ak.ems.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Component
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminSeeder(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    private static final String LEGACY_BROKEN_HASH = "$2a$10$wY1txQsroSljgRv2B4w4M.z9bY6A2wO18t7.A.H/2I8XJd324kKHO";

    @Override
    public void run(String... args) throws Exception {
        userRepository.findByUsername("admin").ifPresentOrElse(existingAdmin -> {
            if (LEGACY_BROKEN_HASH.equals(existingAdmin.getPassword())) {
                existingAdmin.setPassword(passwordEncoder.encode("admin123"));
                userRepository.save(existingAdmin);
                System.out.println("SEEDER: Repaired legacy 'admin' password hash to 'admin123'");
            }
        }, () -> {
            User admin = new User();
            admin.setName("System Admin");
            admin.setUsername("admin");
            admin.setEmail("admin@ems.com");
            admin.setPassword(passwordEncoder.encode("admin123"));

            Role adminRole = roleRepository.findByName("ROLE_ADMIN").orElseGet(() -> {
                Role r = new Role();
                r.setName("ROLE_ADMIN");
                return roleRepository.save(r);
            });

            Set<Role> roles = new HashSet<>();
            roles.add(adminRole);
            admin.setRoles(roles);

            userRepository.save(admin);
            System.out.println("SEEDER: Successfully created 'admin' user with password 'admin123'");
        });
    }
}
