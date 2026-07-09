// src/routes/inventory.ts

import { Router, Request, Response } from 'express';
import {
  CreateInventoryRequest,
  UpdateInventoryRequest,
} from '../types';

import pool from '../db';

export const inventoryRouter = Router();


// GET /api/v1/inventory — List All Inventory Records
inventoryRouter.get('/', async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM inventory ORDER BY id');
    res.status(200).json({
      data: result.rows,
      count: result.rows.length
    })
  } catch (err) {
    console.error('Error fetching inventory records:', err);
    res.status(500).json({ message: 'Internal Server Error', code: 500 });
  }
});

// GET /api/v1/inventory/:id — Get a Single Inventory Record
inventoryRouter.get('/:id', async (req: Request<{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid Inventory Record ID", code: 400});
  }

try {
    const result = await pool.query('SELECT * FROM inventory WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({message: `Inventory Record with ID ${id} not found`, code: 404});
    }
    res.status(200).json({
      data: result.rows[0]
    });
  } catch (err) {
    console.error('Error fetching Inventory Records:', err);
    res.status(500).json({message: 'Internal Server Error', code: 500});
  }
});




// POST /api/v1/inventory — Create a New Inventory Record
inventoryRouter.post('/', async (req: Request, res: Response) => {
  const body: CreateInventoryRequest = req.body;

  if (!body.book_id || body.quantity === undefined || !body.warehouse_location) {
    return res.status(400).json({
      message: "Missing required fields: Book ID, Title, and Warehouse Location are required",
      code: 400
    });
  }

  if (typeof body.quantity !== 'number' || body.quantity < 0) {
    return res.status(400).json({
      message: "Quantity must be a non-negative number",
      code: 400
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO inventory (book_id, quantity, warehouse_location)
      VALUES ($1, $2, $3)
      RETURNING *`,
      [body.book_id, body.quantity, body.warehouse_location]
    );
    res.status(201).json({data: result.rows[0] });
  } catch (err) {
    console.error('Error creating Inventory Record:', err);
    res.status(500).json({message: 'Internal Server Error', code: 500});
  }
});

// PUT /api/v1/inventory/:id — update a record
inventoryRouter.put('/:id', async (req: Request<{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid Inventory Record ID", code: 400 });

  }

  const body: UpdateInventoryRequest = req.body;

  try {
    const result = await pool.query(
      `UPDATE inventory
      SET quantity = COALESCE($1, quantity),
          warehouse_location = COALESCE($2, warehouse_location)
      WHERE id = $3
      RETURNING *`,
      [body.quantity ?? null, body.warehouse_location ?? null, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({message: `Inventory Record with ID ${id} not found`, code:404});
    }
    res.status(200).json({data: result.rows[0]});
  } catch (err) {
    console.error('Error updating Inventory Record:', err);
    res.status(500).json({message: 'Internal Server Error', code: 500});
  }
});

// DELETE /api/v1/inventory/:id — delete a record
inventoryRouter.delete('/:id', async (req: Request<{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({message: "Invalid Inventory Record ID", code: 400 });
  }

  try {
    const result = await pool.query(
      'DELETE FROM inventory WHERE id = $1 RETURNING id', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({message: `Inventory Record with ID ${id} not found`, code: 404});
    }
    res.status(204).send();
  } catch (err) {
    console.error('Error deleting Inventory Record:', err);
    res.status(500).json({message: 'Internal Server Error', code: 500 });
  }
});