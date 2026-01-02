package com.dataclean.backend.dto;

import com.dataclean.backend.entity.DatabaseConnection;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DbRequestDTO {

    private DatabaseConnection db;
    private String query;
}

