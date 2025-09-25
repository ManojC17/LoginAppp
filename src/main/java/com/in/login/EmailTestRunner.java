package com.in.login;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.beans.factory.annotation.Autowired;

@Component
public class EmailTestRunner implements CommandLineRunner {

    @Autowired
    private JavaMailSender mailSender;

    @Override
    public void run(String... args) throws Exception {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo("your-test-email@gmail.com"); // replace with your email
        message.setSubject("Test Email from Spring Boot");
        message.setText("Hello! This is a test email to check your Spring Boot mail configuration.");
        mailSender.send(message);

        System.out.println("Test email sent successfully!");
    }
}
