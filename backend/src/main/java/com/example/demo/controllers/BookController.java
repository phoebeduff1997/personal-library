package com.example.demo.controllers;

import com.example.demo.entities.Book;
import com.example.demo.entities.dtos.BookSummaryDTO;
import com.example.demo.entities.dtos.BookUploadDTO;
import com.example.demo.services.BookService;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

@RestController
@AllArgsConstructor
public class BookController
{
    @Autowired
    private BookService bookService;

    @GetMapping(Urls.Book.Get.GET_ALL_BOOK_SUMMARIES)
    public List<BookSummaryDTO> getAllBookSummaries()
    {
        return bookService.getAllBookSummaries();
    }

	@GetMapping(Urls.Book.Get.GET_BOOK)
	public Book getBookById(@RequestParam("id") Long id)
	{
		return bookService.getBookById(id);
	}

	@PostMapping(path = Urls.Book.Post.CREATE_BOOK, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public BookSummaryDTO createBook(@RequestParam("book") String bookJsonString, @RequestParam(value = "file", required = false) MultipartFile file)
	{
		//validate parameters
			//create controller validation utils
			//check the important params of the book cannot be null (or empty), as well as the object not being null
		ObjectMapper objectMapper = new ObjectMapper();
		BookUploadDTO bookUploadDTO = objectMapper.readValue(bookJsonString, BookUploadDTO.class);
		return bookService.createBook(bookUploadDTO, file);
	}

	@DeleteMapping(Urls.Book.Delete.DELETE_BOOK)
	public void deleteBook(@RequestParam("id") Long id)
	{
		bookService.deleteBook(id);
	}
}
