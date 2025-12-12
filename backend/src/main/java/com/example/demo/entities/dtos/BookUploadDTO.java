package com.example.demo.entities.dtos;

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
public class BookUploadDTO
{
	private String name;
	private String author;
	private Category category;
	private String isbn;
	private Integer publicationYear;
	private String description;
	private ZonedDateTime createdAt;
}
