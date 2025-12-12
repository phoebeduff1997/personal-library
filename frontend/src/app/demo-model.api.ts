const BASE_BACKEND_LOCATION = 'http://localhost:8080/';
const BOOK_BASE = BASE_BACKEND_LOCATION + 'api/book';
const REVIEW_BASE = BASE_BACKEND_LOCATION + 'api/review';
const READING_STATUS_BASE = BASE_BACKEND_LOCATION + 'api/readingStatus';
const NOTE_BASE = BASE_BACKEND_LOCATION + 'api/note';

export const DemoModelApi = {
    Book: {
        get: {
            getAllBookSummaries: BOOK_BASE + '/bookSummaries',
            getBookById: BOOK_BASE
        },
        post: {
            createBook: BOOK_BASE
        },
        delete: {
            deleteBook: BOOK_BASE
        }
    },
    Review: {
        post: {
            saveReview: REVIEW_BASE + '?bookId='
        }
    },
    Note: {
        post: {
            saveNote: NOTE_BASE + '?bookId='
        },
        delete: {
            deleteNote: NOTE_BASE
        }
    },
    ReadingStatus: {
        post: {
            saveReview: READING_STATUS_BASE + '?bookId='
        }
    }
}
