package com.example.demo.controllers;

import com.example.demo.entities.Review;
import com.example.demo.services.ReviewService;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
public class ReviewController
{
	@Autowired
	ReviewService reviewService;

	@PostMapping(Urls.Review.Post.SAVE_REVIEW)
	public Review saveReview(@RequestParam("bookId") Long bookId, @RequestBody Review review)
	{
		return reviewService.saveReview(bookId, review);
	}
}
