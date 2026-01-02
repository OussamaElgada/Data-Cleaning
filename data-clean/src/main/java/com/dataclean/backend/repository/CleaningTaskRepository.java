package com.dataclean.backend.repository;

import com.dataclean.backend.entity.CleaningTask;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CleaningTaskRepository extends JpaRepository<CleaningTask, Long> {
    // جلب التاريخ مرتب من الأحدث إلى الأقدم بناءً على إيميل المستخدم
    List<CleaningTask> findByUserEmail(String email);
}