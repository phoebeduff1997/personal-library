package com.example.demo.services;

import com.example.demo.entities.Book;
import com.example.demo.entities.ReadingStatus;
import com.example.demo.repositories.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ReadingStatusService
{
	@Autowired
	BookRepository bookRepository;

	public ReadingStatus saveReadingStatus(long bookId, ReadingStatus readingStatus)
	{
		Book book = bookRepository.getReferenceById(bookId);
		book.setReadingStatus(readingStatus);
		return bookRepository.save(book).getReadingStatus();
	}
}
