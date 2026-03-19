// src/routes/books.ts

import { Router, Request, Response } from 'express';
import {
  Book,
  CreateBookRequest,
  ApiError
} from '../types';

export const bookRouter = Router();

let books: Book[] = [
  {
    id: 1,
    title: "Dune",
    author_id: 1,
    isbn: "978-0441172719",
    price: 9.99,
    published_date: "1965-08-01",
    description: "A science fiction masterpiece about the desert planet Arrakis",
    created_at: "2025-01-01T00:00:00Z"
  },
  {
    id: 2,
    title: "The Left Hand of Darkness",
    author_id: 2,
    isbn: "978-0441478125",
    price: 8.99,
    published_date: "1969-03-01",
    created_at: "2025-01-01T00:00:00Z"
  },
  {
    id: 3,
    title: "Foundation",
    author_id: 3,
    isbn: "978-0553293357",
    price: 7.99,
    published_date: "1951-06-01",
    description: "The first novel in Asimov's Foundation series",
    created_at: "2025-01-01T00:00:00Z"
  }
];

let nextId = 4;

// GET /api/v1/books — list all books
bookRouter.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    data: books,
    count: books.length
  });
});

// GET /api/v1/books/:id — get a single book
bookRouter.get('/:id', (req: Request <{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    const error: ApiError = { message: "Invalid book ID", code: 400 };
    return res.status(400).json(error);
  }

  const book = books.find(b => b.id === id);

  if (!book) {
    const error: ApiError = { message: `Book with ID ${id} not found`, code: 404 };
    return res.status(404).json(error);
  }

  res.status(200).json({ data: book });
});

// POST /api/v1/books — create a new book
bookRouter.post('/', (req: Request, res: Response) => {
  const body: CreateBookRequest = req.body;

  if (!body.title || !body.author_id || !body.isbn || body.price === undefined) {
    const error: ApiError = {
      message: "Missing required fields: title, author_id, isbn, and price are required",
      code: 400
    };
    return res.status(400).json(error);
  }

  if (typeof body.price !== 'number' || body.price < 0) {
    const error: ApiError = {
      message: "Price must be a non-negative number",
      code: 400
    };
    return res.status(400).json(error);
  }

  const newBook: Book = {
    id: nextId++,
    title: body.title,
    author_id: body.author_id,
    isbn: body.isbn,
    price: body.price,
    published_date: body.published_date,
    description: body.description,
    created_at: new Date().toISOString()
  };

  books.push(newBook);
  res.status(201).json({ data: newBook });
});

// PUT /api/v1/books/:id — update a book
bookRouter.put('/:id', (req: Request <{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    const error: ApiError = { message: "Invalid book ID", code: 400 };
    return res.status(400).json(error);
  }

  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    const error: ApiError = { message: `Book with ID ${id} not found`, code: 404 };
    return res.status(404).json(error);
  }

  const body = req.body;

  books[bookIndex] = {
    ...books[bookIndex],
    ...(body.title && { title: body.title }),
    ...(body.isbn && { isbn: body.isbn }),
    ...(body.price !== undefined && { price: body.price }),
    ...(body.published_date && { published_date: body.published_date }),
    ...(body.description && { description: body.description })
  };

  res.status(200).json({ data: books[bookIndex] });
});

// DELETE /api/v1/books/:id — delete a book
bookRouter.delete('/:id', (req: Request <{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    const error: ApiError = { message: "Invalid book ID", code: 400 };
    return res.status(400).json(error);
  }

  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    const error: ApiError = { message: `Book with ID ${id} not found`, code: 404 };
    return res.status(404).json(error);
  }

  books.splice(bookIndex, 1);
  res.status(204).send();
});