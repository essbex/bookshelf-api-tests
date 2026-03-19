import { Router, Request, Response } from 'express';

import {
    Author,
    CreateAuthorRequest,
    UpdateAuthorRequest,
    ApiError
} from '../types';

export const authorRouter = Router();

// In-Memory Data Store - will be replaced with Postgres soon

let authors: Author[] = [
    {
        id: 1,
        name: "Le Guin, Ursula K.",
        bio: "American author known for The Left Hand of Darkness.",
        created_at: "2026-03-19T00:00:00Z"
    },
    {
        id: 2,
        name: "Melville, Herman",
        bio: "American author known for Moby Dick.",
        created_at: "2026-03-19T00:00:00Z"
    },
    {
        id: 3,
        name: "Asimov, Isaac",
        bio: "American author and professor of biochemistry, known for Foundation",
        created_at: "2026-03-19T00:00:00Z"
    }
];

let nextId = 4;

// GET /api/v1/authors - list all authors
authorRouter.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        data: authors,
        count: authors.length
    });
});

// GET /api/v1/authors/:id - get a single author
authorRouter.get('/:id', (req: Request <{ id: string}>, res: Response) => {
    const id = parseInt(req.params.id)

    if (isNaN(id)) {
        const error: ApiError = {
            message: "Invalid author ID - must be a number",
            code: 400
        };
        return res.status(400).json(error);
    }

    const author = authors.find(a => a.id === id);

    if (!author) {
        const error: ApiError = {
            message: `Author with ID ${id} not found`,
            code: 404
        };
        return res.status(404).json(error);
    }

    res.status(200).json( { data: author} );
});

// POST /api/v1/authors — create a new author
authorRouter.post('/', (req: Request, res: Response) => {
  const body: CreateAuthorRequest = req.body;

  // Validate required fields
  if (!body.name || !body.bio) {
    const error: ApiError = {
      message: "Missing required fields: name and bio are required",
      code: 400,
      details: `Received: name=${body.name ? 'present' : 'missing'}, bio=${body.bio ? 'present' : 'missing'}`
    };
    return res.status(400).json(error);
  }

  const newAuthor: Author = {
    id: nextId++,
    name: body.name,
    bio: body.bio,
    created_at: new Date().toISOString()
  };

  authors.push(newAuthor);
  res.status(201).json({ data: newAuthor });
});

// PUT /api/v1/authors/:id — update an author
authorRouter.put('/:id', (req: Request <{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    const error: ApiError = {
      message: "Invalid author ID — must be a number",
      code: 400
    };
    return res.status(400).json(error);
  }

  const authorIndex = authors.findIndex(a => a.id === id);

  if (authorIndex === -1) {
    const error: ApiError = {
      message: `Author with ID ${id} not found`,
      code: 404
    };
    return res.status(404).json(error);
  }

  const body: UpdateAuthorRequest = req.body;

  authors[authorIndex] = {
    ...authors[authorIndex],
    ...(body.name && { name: body.name }),
    ...(body.bio && { bio: body.bio })
  };

  res.status(200).json({ data: authors[authorIndex] });
});

// DELETE /api/v1/authors/:id — delete an author
authorRouter.delete('/:id', (req: Request <{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    const error: ApiError = {
      message: "Invalid author ID — must be a number",
      code: 400
    };
    return res.status(400).json(error);
  }

  const authorIndex = authors.findIndex(a => a.id === id);

  if (authorIndex === -1) {
    const error: ApiError = {
      message: `Author with ID ${id} not found`,
      code: 404
    };
    return res.status(404).json(error);
  }

  authors.splice(authorIndex, 1);
  res.status(204).send();
});