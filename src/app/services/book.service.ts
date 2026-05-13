import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Book {
  id: string;
  title: string;
  authors: string[];
  description: string;
  thumbnail: string;
  publishedDate: string;
  isbn: string;
  previewLink: string;
}

export interface StoreLink {
  name: string;
  url: string;
  color: string;
}

export interface SearchResult {
  books: Book[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class BookService {
  private apiUrl = 'https://www.googleapis.com/books/v1/volumes';
  private apiKey = 'AIzaSyAkfy36PiOm0AtwntOXDBEuY4JDesDf37g';
  readonly pageSize = 40;
  readonly maxOffset = 960;

  constructor(private http: HttpClient) {}

  searchBooks(query: string, offset = 0, searchType: 'title' | 'author' = 'title'): Observable<SearchResult> {
    const q = searchType === 'author' ? `inauthor:${query}` : `intitle:${query}`;
    const url = `${this.apiUrl}?q=${encodeURIComponent(q)}&startIndex=${offset}&maxResults=${this.pageSize}&printType=books&key=${this.apiKey}`;
    return this.http.get<any>(url).pipe(
      map(res => ({
        total: res.totalItems || 0,
        books: (res.items || []).map((item: any) => {
          const info = item.volumeInfo;
          const isbn = (info.industryIdentifiers || []).find((x: any) => x.type === 'ISBN_13')?.identifier || '';
          return {
            id: item.id,
            title: info.title || 'Unknown Title',
            authors: info.authors || ['Unknown Author'],
            description: info.description || '',
            thumbnail: info.imageLinks?.thumbnail?.replace('http:', 'https:') || '',
            publishedDate: info.publishedDate || '',
            isbn,
            previewLink: info.previewLink || ''
          } as Book;
        })
      }))
    );
  }

  getStoreLinks(book: Book): StoreLink[] {
    const q = encodeURIComponent(book.title + ' ' + (book.authors[0] || ''));
    const isbn = book.isbn;
    return [
      // General stores
      { name: 'Amazon', url: isbn ? `https://www.amazon.com/s?k=${isbn}` : `https://www.amazon.com/s?k=${q}&i=stripbooks`, color: '#FF9900' },
      { name: 'eBay', url: `https://www.ebay.com/sch/i.html?_nkw=${q}&_sacat=267`, color: '#E53238' },
      { name: 'Walmart', url: `https://www.walmart.com/search?q=${q}&cat_id=3920`, color: '#0071CE' },
      // Book-specific stores
      { name: 'Barnes & Noble', url: isbn ? `https://www.barnesandnoble.com/s/${isbn}` : `https://www.barnesandnoble.com/s/${q}`, color: '#1B6B2F' },
      { name: 'AbeBooks', url: `https://www.abebooks.com/servlet/SearchResults?kn=${q}`, color: '#C62828' },
      { name: 'ThriftBooks', url: `https://www.thriftbooks.com/browse/?b.search=${q}`, color: '#2E7D32' },
      { name: 'Bookshop.org', url: `https://bookshop.org/search?keywords=${q}`, color: '#1565C0' },
      { name: 'Book Depository', url: `https://www.bookdepository.com/search?searchTerm=${q}`, color: '#E67E22' },
      { name: 'Alibris', url: `https://www.alibris.com/search/books/isbn/${isbn || q}`, color: '#8B0000' },
      { name: "Powell's Books", url: `https://www.powells.com/searchresults?keyword=${q}`, color: '#704214' },
      // Manga/Comics
      { name: 'RightStuf Anime', url: `https://www.rightstufanime.com/search?keywords=${q}`, color: '#E91E63' },
      { name: 'Kinokuniya', url: `https://united-states.kinokuniya.com/search?keyword=${q}`, color: '#D32F2F' },
      // Digital/eBooks
      { name: 'Kindle', url: `https://www.amazon.com/s?k=${q}&i=digital-text`, color: '#00A8E1' },
      { name: 'Apple Books', url: `https://books.apple.com/us/search?term=${q}`, color: '#555555' },
      { name: 'Kobo', url: `https://www.kobo.com/us/en/search?query=${q}`, color: '#E31837' },
      { name: 'Google Play Books', url: `https://play.google.com/store/search?q=${q}&c=books`, color: '#4285F4' }
    ];
  }
}
