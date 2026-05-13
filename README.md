# 📚 BookFinder

A book search web app that lets you search for any book and compare prices across all major online bookstores.

---

## Features

- Search books by **Title** or **Author**
- Powered by **Google Books API** — up-to-date data including manga, novels, and more
- Each result shows:
  - Book cover image
  - Title, author, publish date
  - Description
- **15 store buttons** per book to compare prices:
  - General: Amazon, eBay, Walmart
  - Book stores: Barnes & Noble, AbeBooks, ThriftBooks, Bookshop.org, Book Depository, Alibris, Powell's Books
  - Manga/Comics: RightStuf Anime, Kinokuniya
  - Digital/eBooks: Kindle, Apple Books, Kobo, Google Play Books
- **Load More** button to paginate through results

---

## Tech Stack

- **Frontend:** Angular 13
- **API:** Google Books API (free, requires API key)
- **No backend** — runs entirely in the browser

---

## Getting Started

### Requirements
- Node.js
- Angular CLI (`npm install -g @angular/cli`)

### Run locally

```bash
cd book-finder
npm install
ng serve --open
```

App will open at `http://localhost:4200`

### Build for production

```bash
ng build --configuration production
```

Output will be in the `dist/book-finder` folder. You can drag and drop this folder to [Netlify](https://netlify.com) to deploy for free.

---

## API Key

This app uses the **Google Books API**. The API key is stored in:

```
src/app/services/book.service.ts
```

To get your own free API key:
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a project
3. Enable **Books API**
4. Go to **Credentials** → **Create API Key**
5. Replace the key in `book.service.ts`

Free tier gives **1,000 requests per day**.

---

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── book-search/      # Search bar and results page
│   │   └── book-card/        # Individual book card with store links
│   └── services/
│       └── book.service.ts   # Google Books API calls and store links
└── styles.css                # Global styles
```

---

## Deployment (Netlify)

1. Run `ng build --configuration production`
2. Go to [netlify.com](https://netlify.com) and sign up free
3. Drag the `dist/book-finder` folder onto the Netlify deploy page
4. Get a public URL instantly

---

## Notes

- Store buttons open the store's search page for that book in a new tab
- Real-time price checking is not available as most stores don't offer free pricing APIs
- Google Books API returns up to 1,000 results per search query
