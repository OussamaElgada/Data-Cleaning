package com.dataclean.backend.dto;

import lombok.*;

@NoArgsConstructor @AllArgsConstructor @Getter @Setter @Data
public class LoginRequest {
    private String email;
    private String password;
}
