package com.example.demo.controllers;

import com.example.demo.entities.Note;
import com.example.demo.services.NoteService;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
public class NoteController
{
	@Autowired
	NoteService noteService;

	@PostMapping(Urls.Note.Post.SAVE_NOTE)
	public Note saveNote(@RequestParam("bookId") Long bookId, @RequestBody Note note)
	{
		return noteService.saveNote(bookId, note);
	}

	@DeleteMapping(Urls.Note.Delete.DELETE_NOTE)
	public void deleteNote(@RequestParam("id") Long id)
	{
		noteService.deleteNote(id);
	}
}
