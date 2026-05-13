import { Component } from '@angular/core';
import { BookService, Book } from '../../services/book.service';

@Component({
  selector: 'app-book-search',
  templateUrl: './book-search.component.html',
  styleUrls: ['./book-search.component.css']
})
export class BookSearchComponent {
  query = '';
  searchType: 'title' | 'author' = 'title';
  books: Book[] = [];
  loading = false;
  loadingMore = false;
  loadMoreError = '';
  error = '';
  searched = false;
  total = 0;
  offset = 0;

  constructor(private bookService: BookService) {}

  get hasMore(): boolean {
    return this.offset < this.bookService.maxOffset && this.books.length < this.total;
  }

  search(): void {
    if (!this.query.trim()) return;
    this.loading = true;
    this.error = '';
    this.loadMoreError = '';
    this.books = [];
    this.searched = true;
    this.offset = 0;
    this.total = 0;

    this.bookService.searchBooks(this.query, 0, this.searchType).subscribe({
      next: result => {
        this.books = result.books;
        this.total = result.total;
        this.offset = this.bookService.pageSize;
        this.loading = false;
      },
      error: () => {
        this.error = 'Something went wrong. Please check your internet connection and try again.';
        this.loading = false;
      }
    });
  }

  loadMore(): void {
    if (this.loadingMore) return;
    this.loadingMore = true;
    this.loadMoreError = '';

    this.bookService.searchBooks(this.query, this.offset, this.searchType).subscribe({
      next: result => {
        if (result.books.length === 0) {
          this.loadMoreError = 'No more results found.';
          this.total = this.books.length;
        } else {
          this.books = [...this.books, ...result.books];
          this.offset += this.bookService.pageSize;
        }
        this.loadingMore = false;
      },
      error: () => {
        this.loadMoreError = 'Failed to load more. Please try again.';
        this.loadingMore = false;
      }
    });
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') this.search();
  }
}
