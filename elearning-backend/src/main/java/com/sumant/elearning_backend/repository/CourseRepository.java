package com.sumant.elearning_backend.repository;

import com.sumant.elearning_backend.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {

    List<Course> findByCategory(String category);

    List<Course> findByTitleContainingIgnoreCase(String keyword);
}
