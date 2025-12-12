package com.example.demo.services;

import com.example.demo.entities.Book;
import com.example.demo.entities.converters.BookSummaryDTOConverter;
import com.example.demo.entities.converters.BookUploadDTOConverter;
import com.example.demo.entities.dtos.BookSummaryDTO;
import com.example.demo.entities.dtos.BookUploadDTO;
import com.example.demo.repositories.BookRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

import static com.example.demo.entities.ReadingStatus.createDefaultReadingStatus;

@Service
@RequiredArgsConstructor
public class BookService
{

    @Autowired
    BookRepository bookRepository;

    public Book getBookById(long id)
    {
        return bookRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Book not found"));
    }

    public List<BookSummaryDTO> getAllBookSummaries()
    {
        return bookRepository.findAll()
                .stream()
                .map(book -> BookSummaryDTOConverter.toDTO(book))
                .collect(Collectors.toList());
    }

	public BookSummaryDTO createBook(BookUploadDTO bookUploadDTO, MultipartFile file)
	{
		//make sure the book is all good and valid
		//make a service vlaidation utils class
		Book book = BookUploadDTOConverter.toEntity(bookUploadDTO);
		book.setReadingStatus(createDefaultReadingStatus());
		try {
			if (file != null)
			{
				book.setImageData(file.getBytes());
			}
		} catch (IOException e) {
			throw new RuntimeException(e);
		}
		return BookSummaryDTOConverter.toDTO(bookRepository.save(book));
	}

	public void deleteBook(long id)
	{
		bookRepository.deleteById(id);
	}
}
