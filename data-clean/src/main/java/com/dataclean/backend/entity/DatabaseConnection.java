package com.dataclean.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter @Table(name = "dbConnections")
@Data
@NoArgsConstructor
@AllArgsConstructor @Builder
public class DatabaseConnection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String dbType; // MYSQL | POSTGRES | ORACLE | SQLSERVER
    private String host;
    private String port;
    private String dbName;
    private String username;
    private String password;

    private Long userId;
}
