package com.example.demo.entities.converters;

import com.example.demo.entities.Book;
import com.example.demo.entities.dtos.BookUploadDTO;

import java.io.IOException;

public class BookUploadDTOConverter
{
	public static Book toEntity(BookUploadDTO bookUploadDTO)
	{
		return Book.builder()
				.name(bookUploadDTO.getName())
				.author(bookUploadDTO.getAuthor())
				.category(bookUploadDTO.getCategory())
				.isbn(bookUploadDTO.getIsbn())
				.publicationYear(bookUploadDTO.getPublicationYear())
				.description(bookUploadDTO.getDescription())
				.createdAt(bookUploadDTO.getCreatedAt())
				.build();
	}
}
