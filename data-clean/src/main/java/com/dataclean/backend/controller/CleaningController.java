package com.dataclean.backend.controller;

import com.dataclean.backend.entity.CleaningTask;
import com.dataclean.backend.repository.CleaningTaskRepository;
import com.dataclean.backend.services.AdvancedCleaningService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.*;

@RestController // حيدنا @CrossOrigin من هنا
@RequestMapping("/api/cleaning")
@RequiredArgsConstructor
public class CleaningController {

    private final AdvancedCleaningService cleaningService;
    private final CleaningTaskRepository cleaningTaskRepository;

    @PostMapping(value = "/process", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> handleCompleteCleaning(
            @RequestParam("files") List<MultipartFile> files,
            @RequestParam(value = "masterHeaderFile", required = false) String masterHeaderFile,
            @RequestParam(value = "numericColumns", required = false) List<String> numericColumns) {
        try {
            List<String> cols = (numericColumns != null) ? numericColumns : new ArrayList<>();

            String finalMaster = (masterHeaderFile == null || masterHeaderFile.isEmpty())
                    ? files.get(0).getOriginalFilename()
                    : masterHeaderFile;

            List<Map<String, Object>> result = cleaningService.processCompleteCleaning(files, finalMaster, cols);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Error: " + e.getMessage());
        }
    }
    @GetMapping("/history")
    public ResponseEntity<List<CleaningTask>> getUserHistory(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(cleaningTaskRepository.findByUserEmail(email));
    }
}