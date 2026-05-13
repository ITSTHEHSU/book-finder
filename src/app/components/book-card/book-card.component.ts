import { Component, Input } from '@angular/core';
import { Book, BookService, StoreLink } from '../../services/book.service';

@Component({
  selector: 'app-book-card',
  templateUrl: './book-card.component.html',
  styleUrls: ['./book-card.component.css']
})
export class BookCardComponent {
  @Input() book!: Book;
  expanded = false;

  constructor(private bookService: BookService) {}

  get storeLinks(): StoreLink[] {
    return this.bookService.getStoreLinks(this.book);
  }

  get shortDescription(): string {
    if (!this.book.description) return 'No description available.';
    return this.book.description.length > 150
      ? this.book.description.slice(0, 150) + '...'
      : this.book.description;
  }
}
