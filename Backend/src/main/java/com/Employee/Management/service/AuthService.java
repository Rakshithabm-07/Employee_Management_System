package com.Employee.Management.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.Employee.Management.config.JwtUtil;
import com.Employee.Management.dto.LoginRequest;
import com.Employee.Management.dto.LoginResponse;
import com.Employee.Management.entity.Employee;
import com.Employee.Management.repository.EmployeeRepository;

@Service
public class AuthService {

    private final EmployeeRepository employeeRepository;
    private final BCryptPasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    public AuthService(EmployeeRepository employeeRepository,
            BCryptPasswordEncoder encoder,
            JwtUtil jwtUtil) {
        this.employeeRepository = employeeRepository;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
    }

    public LoginResponse authenticate(LoginRequest req) {

        Employee emp = employeeRepository
                .findByCompanyEmailOrEmploymentCode(
                        req.getIdentifier(), req.getIdentifier()
                )
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!encoder.matches(req.getPassword(), emp.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String role = emp.getRole();

        String token = jwtUtil.generateToken(
                emp.getId().toString(), role
        );

        return new LoginResponse(token, role);
    }
}
