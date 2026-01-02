package com.dataclean.backend.services;

import com.dataclean.backend.entity.User;
import com.dataclean.backend.repository.CleaningTaskRepository;
import com.dataclean.backend.entity.CleaningTask;
import com.dataclean.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.opencsv.CSVReader;
import java.io.InputStreamReader;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdvancedCleaningService {

    private final CleaningTaskRepository cleaningTaskRepository;
    private final UserRepository userRepository;

    public List<Map<String, Object>> processCompleteCleaning(
            List<MultipartFile> files,
            String masterHeaderFile,
            List<String> avgCols) throws Exception {

        List<Map<String, Object>> allData = new ArrayList<>();
        List<String> targetHeaders = new ArrayList<>();

        // 1. استخراج الـ Master Header
        for (MultipartFile file : files) {
            if (file.getOriginalFilename() != null && file.getOriginalFilename().equals(masterHeaderFile)) {
                try (CSVReader reader = new CSVReader(new InputStreamReader(file.getInputStream()))) {
                    String[] header = reader.readNext();
                    if (header != null) {
                        targetHeaders = Arrays.stream(header)
                                .map(h -> h.trim().replaceAll("^\uFEFF", ""))
                                .collect(Collectors.toList());
                    }
                }
                break;
            }
        }

        // 2. قراءة وتوحيد الملفات
        for (MultipartFile file : files) {
            if (!file.isEmpty()) {
                allData.addAll(parseAndAlignFile(file, targetHeaders));
            }
        }

        int originalSize = allData.size();

        // 3. حذف التكرار (Deduplication) مع حساب العدد
        long distinctCount = allData.stream().distinct().count();
        int duplicatesRemoved = originalSize - (int) distinctCount;
        List<Map<String, Object>> cleanedData = allData.stream().distinct().collect(Collectors.toList());

        // 4. تعويض القيم المفقودة (Average Imputation) مع حساب الحالات
        int missingValuesHandled = 0;
        for (String col : avgCols) {
            String trimmedCol = col.trim();
            if (!cleanedData.isEmpty() && cleanedData.get(0).containsKey(trimmedCol)) {
                double avg = cleanedData.stream()
                        .map(row -> row.get(trimmedCol))
                        .filter(val -> val != null && isNumeric(val.toString()))
                        .mapToDouble(val -> Double.parseDouble(val.toString()))
                        .average().orElse(0.0);

                for (Map<String, Object> row : cleanedData) {
                    Object val = row.get(trimmedCol);
                    if (val == null || val.toString().trim().isEmpty() || val.toString().equals("N/A")) {
                        row.put(trimmedCol, Math.round(avg * 100.0) / 100.0);
                        missingValuesHandled++; // زيادة العداد عند كل تعويض
                    }
                }
            }
        }

        // 5. التنظيف القاسي (Hard Clean)
        int initialBeforeHardClean = cleanedData.size();
        cleanedData.removeIf(row -> row.entrySet().stream()
                .anyMatch(e -> !avgCols.contains(e.getKey()) && (e.getValue() == null || e.getValue().toString().trim().isEmpty() || e.getValue().toString().equals("N/A")))
        );
        int rowsRemovedByHardClean = initialBeforeHardClean - cleanedData.size();

        // 6. جلب المستخدم الحالي
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User currentUser = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 7. تسجيل العملية بالإحصائيات الجديدة
        CleaningTask task = CleaningTask.builder()
                .fileName(masterHeaderFile != null ? masterHeaderFile : "Merged_Dataset")
                .processedAt(LocalDateTime.now())
                .rowsBefore(originalSize)
                .rowsAfter(cleanedData.size())
                .duplicatesRemoved(duplicatesRemoved) // تأكد من وجود الحقل في الـ Entity
                .missingValuesHandled(missingValuesHandled) // تأكد من وجود الحقل في الـ Entity
                .status("COMPLETED")
                .appliedFilters(Arrays.asList("DEDUPLICATION", "AVG_IMPUTATION", "HARD_CLEAN"))
                .user(currentUser)
                .build();

        cleaningTaskRepository.save(task);

        return cleanedData;
    }
    private List<Map<String, Object>> parseAndAlignFile(MultipartFile file, List<String> targetHeaders) throws Exception {
        List<Map<String, Object>> data = new ArrayList<>();
        try (CSVReader reader = new CSVReader(new InputStreamReader(file.getInputStream()))) {
            String[] fileHeader = reader.readNext();
            if (fileHeader == null) return data;

            List<String> currentHeader = Arrays.stream(fileHeader).map(String::trim).collect(Collectors.toList());
            String[] line;
            while ((line = reader.readNext()) != null) {
                Map<String, Object> row = new HashMap<>();
                for (String target : targetHeaders) {
                    int index = currentHeader.indexOf(target);
                    // إذا كان العمود موجود في الملف الحالي، نأخذ قيمته، وإلا نضع null
                    row.put(target, (index != -1 && index < line.length) ? line[index].trim() : null);
                }
                data.add(row);
            }
        }
        return data;
    }

    private boolean isNumeric(String str) {
        return str != null && str.matches("-?\\d+(\\.\\d+)?");
    }

}