package com.in.login.Service;

import com.in.login.DTO.*;

public interface UserService {
    String registerUser(RegisterRequest request);
    LoginResponse login(LoginRequest request);
    String forgotPassword(String email);
    String resetPassword(ResetPasswordRequest request);
}
