package com.example.demo.entities.converters;

import com.example.demo.entities.Book;
import com.example.demo.entities.dtos.BookSummaryDTO;

public class BookSummaryDTOConverter
{
    public static BookSummaryDTO toDTO(Book book)
    {
        return BookSummaryDTO.builder()
				.id(book.getId())
				.name(book.getName())
				.author(book.getAuthor())
				.category(book.getCategory())
				.createdAt(book.getCreatedAt())
				.imageData(book.getImageData())
				.readingStatus(book.getReadingStatus())
                .rating(book.getReview() != null ? book.getReview().getRating() : null)
                .build();
    }
}
