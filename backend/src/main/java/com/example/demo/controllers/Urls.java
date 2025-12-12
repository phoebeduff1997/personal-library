package com.example.demo.controllers;

import lombok.AccessLevel;
import lombok.NoArgsConstructor;

public class Urls
{
    public static final String DEMO = "/api";

    @NoArgsConstructor(access = AccessLevel.PRIVATE)
    public static final class Book
    {
        public static final String BASE = DEMO + "/book";

        @NoArgsConstructor(access = AccessLevel.PRIVATE)
        public static final class Get
        {
            public static final String GET_ALL_BOOK_SUMMARIES = BASE + "/bookSummaries";
            public static final String GET_BOOK = BASE;
        }

		@NoArgsConstructor(access = AccessLevel.PRIVATE)
		public static final class Post
		{
			public static final String CREATE_BOOK = BASE;
		}

		@NoArgsConstructor(access = AccessLevel.PRIVATE)
		public static final class Delete
		{
			public static final String DELETE_BOOK = BASE;
		}
    }

	@NoArgsConstructor(access = AccessLevel.PRIVATE)
	public static final class Review
	{
		public static final String BASE = DEMO + "/review";

		@NoArgsConstructor(access = AccessLevel.PRIVATE)
		public static final class Post
		{
			public static final String SAVE_REVIEW = BASE;
		}
	}

	@NoArgsConstructor(access = AccessLevel.PRIVATE)
	public static final class Note
	{
		public static final String BASE = DEMO + "/note";

		@NoArgsConstructor(access = AccessLevel.PRIVATE)
		public static final class Post
		{
			public static final String SAVE_NOTE = BASE;
		}

		@NoArgsConstructor(access = AccessLevel.PRIVATE)
		public static final class Delete
		{
			public static final String DELETE_NOTE = BASE;
		}
	}

	@NoArgsConstructor(access = AccessLevel.PRIVATE)
	public static final class ReadingStatus
	{
		public static final String BASE = DEMO + "/readingStatus";

		@NoArgsConstructor(access = AccessLevel.PRIVATE)
		public static final class Post
		{
			public static final String SAVE_READING_STATUS = BASE;
		}
	}
}
