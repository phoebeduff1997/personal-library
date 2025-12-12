package com.example.demo.services;

import com.example.demo.entities.Book;
import com.example.demo.entities.Review;
import com.example.demo.repositories.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ReviewService
{
	@Autowired
	BookRepository bookRepository;

	public Review saveReview(long bookId, Review review)
	{
		Book book = bookRepository.getReferenceById(bookId);
		book.setReview(review);
		return bookRepository.save(book).getReview();
	}
}
