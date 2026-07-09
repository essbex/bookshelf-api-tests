import { Router, Request, Response } from 'express';
import pool from '../db';

import {
    CreateAuthorRequest,
    UpdateAuthorRequest,
} from '../types';

export const authorRouter = Router();

// GET /api/v1/authors - list all authors
authorRouter.get('/', async (req: Request, res: Response) => {
    try {
        const result = await pool.query(
            'SELECT * FROM authors ORDER BY id'
        );
        res.status(200).json({
            data: result.rows,
            count: result.rows.length
        });
    } catch (err) {
        console.error('Error fetching authors:', err);
        res.status(500).json({ message: 'Internal Server Error', code: 500 });
    }
});

// GET /api/v1/authors/:id - get a single author
authorRouter.get('/:id', async (req: Request<{ id: string }>, res: Response) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({
                message: 'Invalid Author ID - must be a number',
                code: 400
            });
        }

        const result = await pool.query(
            'SELECT * FROM authors WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({message: `Author with ID ${id} not found`,
                code: 404});
        }
        res.status(200).json({ data: result.rows[0] });
    } catch (err) {
        console.error('Error fetching author:', err);
        res.status(500).json({ message: 'Internal Server Error', code: 500 });
    }
});

// POST /api/v1/authors — create a new author
authorRouter.post('/', async (req: Request, res: Response) => {
    const body: CreateAuthorRequest = req.body;

    // Validate required fields
    if (!body.name || !body.bio) {
        return res.status(400).json({message: "Missing required fields: name and bio are required", code: 400});
    }

    try {
        const result = await pool.query(
            'INSERT INTO authors (name, bio) VALUES ($1, $2) RETURNING *',
            [body.name, body.bio]
        );

        res.status(201).json({ data: result.rows[0] });
    } catch (err) {
        console.error('Error creating author:', err);
        res.status(500).json({ message: 'Internal Server Error', code: 500 });
    }
});

// PUT /api/v1/authors/:id — update an author
authorRouter.put('/:id', async (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({message: "Invalid author ID — must be a number", code: 400});
    }

    const body: UpdateAuthorRequest = req.body;

    try {
        const result = await pool.query(
            `UPDATE authors
             SET name = COALESCE($1, name),
                 bio = COALESCE($2, bio)
             WHERE id = $3
             RETURNING *`,
            [body.name ?? null, body.bio ?? null, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({message: `Author with ID ${id} not found`, code: 404});
        }

        res.status(200).json({ data: result.rows[0] });
    } catch (err) {
        console.error('Error updating author:', err);
        res.status(500).json({ message: 'Internal Server Error', code: 500 });
    }
});

// DELETE /api/v1/authors/:id — delete an author
authorRouter.delete('/:id', async (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({message: "Invalid author ID — must be a number", code: 400});
    }

    try {
        const result = await pool.query(
            'DELETE FROM authors WHERE id = $1 RETURNING id',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({message: `Author with ID ${id} not found`, code: 404});
        }

        res.status(204).send();
    } catch (err) {
        console.error('Error deleting author:', err);
        res.status(500).json({ message: 'Internal Server Error', code: 500 });
    }
});
