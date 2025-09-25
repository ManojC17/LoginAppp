package com.in.login.DTO;

public class LoginRequest {
    private String role;       // STUDENT or TEACHER
    private String identifier; // email for teachers, regNo for students
    private String password;
    // getters/setters
	public LoginRequest() {
		super();
		// TODO Auto-generated constructor stub
	}
	public LoginRequest(String role, String identifier, String password) {
		super();
		this.role = role;
		this.identifier = identifier;
		this.password = password;
	}
	public String getRole() {
		return role;
	}
	public void setRole(String role) {
		this.role = role;
	}
	public String getIdentifier() {
		return identifier;
	}
	public void setIdentifier(String identifier) {
		this.identifier = identifier;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
    
    
}