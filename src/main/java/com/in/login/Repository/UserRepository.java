package com.in.login.Repository;

import com.in.login.Entitys.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    // For Teacher login
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);

    // For Student login
    Optional<User> findByRegNo(String regNo);
    boolean existsByRegNo(String regNo);

    // For password reset
    Optional<User> findByResetToken(String resetToken);
}
