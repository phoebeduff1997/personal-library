package com.example.demo.services;

import com.example.demo.entities.Book;
import com.example.demo.entities.Note;
import com.example.demo.repositories.BookRepository;
import com.example.demo.repositories.NoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NoteService
{
	@Autowired
	BookRepository bookRepository;

	@Autowired
	NoteRepository noteRepository;

	public Note saveNote(long bookId, Note note)
	{
		Book book = bookRepository.getReferenceById(bookId);
		List<Note>  notes = book.getNotes();
		notes.add(note);
		book.setNotes(notes);
		return bookRepository.save(book).getNotes().getLast();
	}

	public void deleteNote(long id)
	{
		noteRepository.deleteById(id);
	}
}
