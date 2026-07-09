// src/routes/books.ts
import { Router, Request, Response } from 'express';
import {
  CreateBookRequest,
  UpdateBookRequest
} from '../types';

import pool from '../db';

export const bookRouter = Router();

// GET /api/v1/books — list all books
bookRouter.get('/', async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM books ORDER BY id');
    res.status(200).json({
      data: result.rows,
      count: result.rows.length
    });
  } catch (err) {
    console.error('Error fetching books:', err);
    res.status(500).json({ message: 'Internal Server Error', code: 500 });
  }
});

  

// GET /api/v1/books/:id — get a single book
bookRouter.get('/:id', async (req: Request <{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid book ID", code: 400});
  }

try {
    const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({message: `Book with ID ${id} not found`, code: 404});
    }
    res.status(200).json({
      data: result.rows[0]
    });
  } catch (err) {
    console.error('Error fetching books:', err);
    res.status(500).json({message: 'Internal Server Error', code: 500});
  }
});

// POST /api/v1/books — create a new book
bookRouter.post('/', async (req: Request, res: Response) => {
  const body: CreateBookRequest = req.body;

  if (!body.title || !body.author_id || !body.isbn || body.price === undefined) {
    return res.status(400).json({
      message: "Missing required fields: title, author_id, isbn, and price are required",
      code: 400
    });
  }

  if (typeof body.price !== 'number' || body.price < 0) {
    return res.status(400).json({
      message: "Price must be a non-negative number",
      code: 400
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO books (title, author_id, isbn, price, published_date, description)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [body.title, body.author_id, body.isbn, body.price, body.published_date ?? null, body.description ?? null]
    );
    res.status(201).json({data: result.rows[0] });
  } catch (err) {
    console.error('Error creating book:', err);
    res.status(500).json({message: 'Internal Server Error', code: 500});
  }
});


// PUT /api/v1/books/:id — update a book
bookRouter.put('/:id', async (req: Request <{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid book ID", code: 400 });

  }

  const body: UpdateBookRequest = req.body;

  try {
    const result = await pool.query(
      `UPDATE books
      SET title = COALESCE($1, title),
          isbn = COALESCE($2, isbn),
          price = COALESCE($3, price),
          published_date = COALESCE($4, published_date),
          description = COALESCE($5, description)
      WHERE id = $6
      RETURNING *`,
      [body.title ?? null, body.isbn ?? null, body.price ?? null, body.published_date ?? null, body.description ?? null, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({message: `Book with ID ${id} not found`, code:404});
    }
    res.status(200).json({data: result.rows[0]});
  } catch (err) {
    console.error('Error updating book:', err);
    res.status(500).json({message: 'Internal Server Error', code: 500});
  }
});


// DELETE /api/v1/books/:id — delete a book
bookRouter.delete('/:id', async (req: Request <{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid book ID", code: 400 });
  }

  try {
    const result = await pool.query(
      'DELETE FROM books WHERE id = $1 RETURNING id', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({message: `Book with ID ${id} not found`, code: 404});
    }
    res.status(204).send();
  } catch (err) {
    console.error('Error deleting book:', err);
    res.status(500).json({message: 'Internal Server Error', code: 500 });
  }
});