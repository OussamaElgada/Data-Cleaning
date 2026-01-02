package com.dataclean.backend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CleaningTask {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;
    private LocalDateTime processedAt;
    private Integer rowsBefore;
    private Integer rowsAfter;
    private int duplicatesRemoved;
    private int missingValuesHandled;
    private String status; // COMPLETED, FAILED

    @ElementCollection
    private List<String> appliedFilters; // ["REMOVE_DUPLICATES", "IMPUTE_AVG"]
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}