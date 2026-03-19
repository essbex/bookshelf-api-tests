// src/routes/inventory.ts

import { Router, Request, Response } from 'express';
import {
  InventoryRecord,
  CreateInventoryRequest,
  ApiError
} from '../types';

export const inventoryRouter = Router();

let inventory: InventoryRecord[] = [
  {
    id: 1,
    book_id: 1,
    quantity: 25,
    warehouse_location: "Austin-A1",
    updated_at: "2025-01-15T10:30:00Z"
  },
  {
    id: 2,
    book_id: 2,
    quantity: 12,
    warehouse_location: "Austin-B3",
    updated_at: "2025-01-15T10:30:00Z"
  },
  {
    id: 3,
    book_id: 3,
    quantity: 0,
    warehouse_location: "Dallas-C2",
    updated_at: "2025-01-15T10:30:00Z"
  }
];

let nextId = 4;

// GET /api/v1/inventory — list all records
inventoryRouter.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    data: inventory,
    count: inventory.length
  });
});

// GET /api/v1/inventory/:id — get a single record
inventoryRouter.get('/:id', (req: Request<{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    const error: ApiError = { message: "Invalid inventory ID", code: 400 };
    return res.status(400).json(error);
  }

  const record = inventory.find(r => r.id === id);

  if (!record) {
    const error: ApiError = { message: `Inventory record with ID ${id} not found`, code: 404 };
    return res.status(404).json(error);
  }

  res.status(200).json({ data: record });
});

// POST /api/v1/inventory — create a new record
inventoryRouter.post('/', (req: Request, res: Response) => {
  const body: CreateInventoryRequest = req.body;

  if (!body.book_id || body.quantity === undefined || !body.warehouse_location) {
    const error: ApiError = {
      message: "Missing required fields: book_id, quantity, and warehouse_location are required",
      code: 400
    };
    return res.status(400).json(error);
  }

  if (typeof body.quantity !== 'number' || body.quantity < 0) {
    const error: ApiError = {
      message: "Quantity must be a non-negative number",
      code: 400
    };
    return res.status(400).json(error);
  }

  const newRecord: InventoryRecord = {
    id: nextId++,
    book_id: body.book_id,
    quantity: body.quantity,
    warehouse_location: body.warehouse_location,
    updated_at: new Date().toISOString()
  };

  inventory.push(newRecord);
  res.status(201).json({ data: newRecord });
});

// PUT /api/v1/inventory/:id — update a record
inventoryRouter.put('/:id', (req: Request<{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    const error: ApiError = { message: "Invalid inventory ID", code: 400 };
    return res.status(400).json(error);
  }

  const recordIndex = inventory.findIndex(r => r.id === id);

  if (recordIndex === -1) {
    const error: ApiError = { message: `Inventory record with ID ${id} not found`, code: 404 };
    return res.status(404).json(error);
  }

  const body = req.body;

  inventory[recordIndex] = {
    ...inventory[recordIndex],
    ...(body.quantity !== undefined && { quantity: body.quantity }),
    ...(body.warehouse_location && { warehouse_location: body.warehouse_location }),
    updated_at: new Date().toISOString()
  };

  res.status(200).json({ data: inventory[recordIndex] });
});

// DELETE /api/v1/inventory/:id — delete a record
inventoryRouter.delete('/:id', (req: Request<{ id: string}>, res: Response) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    const error: ApiError = { message: "Invalid inventory ID", code: 400 };
    return res.status(400).json(error);
  }

  const recordIndex = inventory.findIndex(r => r.id === id);

  if (recordIndex === -1) {
    const error: ApiError = { message: `Inventory record with ID ${id} not found`, code: 404 };
    return res.status(404).json(error);
  }

  inventory.splice(recordIndex, 1);
  res.status(204).send();
});