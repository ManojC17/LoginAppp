package com.in.login.DTO;
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String regNo; // only for student
    private String role;  // STUDENT or TEACHER
	public RegisterRequest() {
		super();
		// TODO Auto-generated constructor stub
	}
	public RegisterRequest(String name, String email, String password, String regNo, String role) {
		super();
		this.name = name;
		this.email = email;
		this.password = password;
		this.regNo = regNo;
		this.role = role;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public String getRegNo() {
		return regNo;
	}
	public void setRegNo(String regNo) {
		this.regNo = regNo;
	}
	public String getRole() {
		return role;
	}
	public void setRole(String role) {
		this.role = role;
	}

    // getters, setters, constructors
    
}
