package com.dataclean.backend.controller;

import com.dataclean.backend.dto.DbRequestDTO;
import com.dataclean.backend.entity.DatabaseConnection;
import com.dataclean.backend.services.DataExtractionService;
import com.dataclean.backend.services.DynamicDBService;
import com.dataclean.backend.services.MetadataService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.sql.Connection;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/extract")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class ExtractionController {

    private final DynamicDBService dbService;
    private final DataExtractionService extractionService;
    private final MetadataService metadataService;

    @PostMapping
    public List<Map<String, Object>> extract(@RequestBody DbRequestDTO req) throws Exception {

        Connection conn = dbService.connect(req.getDb());
        return extractionService.extract(conn, req.getQuery());
    }
    @PostMapping("/tables")
    public List<String> getTables(@RequestBody DatabaseConnection db) throws Exception {
        Connection conn = dbService.connect(db);
        return metadataService.getTables(conn); // تأكد أن MetadataService فيها هاد الـ method
    }

    @PostMapping("/columns")
    public List<Map<String, String>> getColumns(@RequestBody DbRequestDTO req) throws Exception {
        Connection conn = dbService.connect(req.getDb());
        // req.getQuery() هنا غادي نعتبروها هي سمية الـ Table اللي صيفطنا من الـ Front
        return metadataService.getColumns(conn, req.getQuery());
    }
    @PostMapping("/download")
    public ResponseEntity<byte[]> downloadData(@RequestBody DbRequestDTO req) throws Exception {
        Connection conn = dbService.connect(req.getDb());
        List<Map<String, Object>> data = extractionService.extract(conn, req.getQuery());


        StringBuilder csvContent = new StringBuilder();
        if (!data.isEmpty()) {
            csvContent.append(String.join(",", data.get(0).keySet())).append("\n");
            for (Map<String, Object> row : data) {
                csvContent.append(row.values().stream().map(Object::toString).collect(Collectors.joining(","))).append("\n");
            }
        }

        byte[] bytes = csvContent.toString().getBytes();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=extracted_data.csv")
                .body(bytes);
    }
}

