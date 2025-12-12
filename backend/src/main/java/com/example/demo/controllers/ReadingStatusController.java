package com.example.demo.controllers;

import com.example.demo.entities.ReadingStatus;
import com.example.demo.services.ReadingStatusService;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
public class ReadingStatusController
{
	@Autowired
	ReadingStatusService readingStatusService;

	@PostMapping(Urls.ReadingStatus.Post.SAVE_READING_STATUS)
	public ReadingStatus saveReadingStatus(@RequestParam("bookId") Long bookId, @RequestBody ReadingStatus readingStatus)
	{
		return readingStatusService.saveReadingStatus(bookId, readingStatus);
	}
}
