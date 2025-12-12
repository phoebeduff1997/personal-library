package com.example.demo.entities.dtos;

import com.example.demo.entities.ReadingStatus;
import com.example.demo.entities.enums.Category;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.ZonedDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class BookSummaryDTO
{
    private long id;
    private String name;
    private String author;
    private Category category;
    private ZonedDateTime createdAt;
	private byte[] imageData;
    private ReadingStatus readingStatus;
    private Integer rating;
}
