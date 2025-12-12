package com.example.demo.entities;

import com.example.demo.entities.enums.Category;
import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.*;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Getter
@Setter
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Book implements Serializable
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private String name;
    private String author;
    private Category category;
    private String isbn;

    @Column(name = "publication_year")
    private Integer publicationYear;

	@Column(columnDefinition = "CLOB")
    private String description;

    @Column(name = "created_at")
    private ZonedDateTime createdAt;

	@Lob
	@Column(name = "image_data")
	private byte[] imageData;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "review_id", referencedColumnName = "id")
    private Review review;

    @OneToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
	@JoinColumn(name = "book_id", referencedColumnName = "id")
    private List<Note> notes = new ArrayList<>();

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JoinColumn(name = "reading_status_id", referencedColumnName = "id")
    private ReadingStatus readingStatus;
}
