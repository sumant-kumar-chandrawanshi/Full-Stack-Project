package com.sumant.elearning_backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "courses")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String category; // e.g. "Programming", "Database"

    @Column(length = 500)
    private String shortDescription;

    @Column(length = 2000)
    private String syllabus; // you can store JSON or plain text

    private String level; // Beginner, Intermediate, Advanced

    private String language; // e.g. "English", "Hindi"
}
