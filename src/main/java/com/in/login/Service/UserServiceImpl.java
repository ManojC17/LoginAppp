package com.in.login.Service;

import com.in.login.DTO.*;
import com.in.login.Entitys.PasswordResetToken;
import com.in.login.Entitys.User;
import com.in.login.Repository.PasswordResetTokenRepository;
import com.in.login.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JavaMailSender mailSender;

    @Override
    public String registerUser(RegisterRequest request) {
        if ("TEACHER".equalsIgnoreCase(request.getRole())) {
            if (userRepository.existsByEmail(request.getEmail())) {
                return "Email already exists!";
            }
        } else if ("STUDENT".equalsIgnoreCase(request.getRole())) {
            if (userRepository.existsByRegNo(request.getRegNo())) {
                return "RegNo already exists!";
            }
        } else {
            return "Invalid role!";
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        if ("STUDENT".equalsIgnoreCase(request.getRole())) {
            user.setRegNo(request.getRegNo());
        }

        userRepository.save(user);
        return request.getRole() + " registered successfully!";
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        Optional<User> userOpt;

        if ("TEACHER".equalsIgnoreCase(request.getRole())) {
            userOpt = userRepository.findByEmail(request.getIdentifier());
        } else if ("STUDENT".equalsIgnoreCase(request.getRole())) {
            userOpt = userRepository.findByRegNo(request.getIdentifier());
        } else {
            throw new RuntimeException("Invalid role!");
        }

        if (userOpt.isEmpty()) {
            throw new RuntimeException("User not found!");
        }

        User user = userOpt.get();
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials!");
        }

        return new LoginResponse(user.getEmail(), user.getName(), "Login successful!");
    }

    @Override
    public String forgotPassword(String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) return "User not found!";

        User user = userOpt.get();

        // generate token
        String token = UUID.randomUUID().toString();
        LocalDateTime expiryDate = LocalDateTime.now().plusMinutes(30);

        // save token in DB
        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setToken(token);
        resetToken.setUser(user);
        resetToken.setExpiryDate(expiryDate);
        tokenRepository.save(resetToken);

        // send email
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Password Reset Request");
        message.setText("Click here to reset your password:\nhttp://localhost:3000/reset?token=" + token);
        mailSender.send(message);

        return "Password reset email sent!";
    }

    @Override
    public String resetPassword(ResetPasswordRequest request) {
        Optional<PasswordResetToken> tokenOpt = tokenRepository.findByToken(request.getToken());
        if (tokenOpt.isEmpty()) return "Invalid or expired token!";

        PasswordResetToken resetToken = tokenOpt.get();

        if (resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            return "Token has expired!";
        }

        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        // remove token after reset
        tokenRepository.delete(resetToken);

        return "Password has been reset successfully!";
    }
}
