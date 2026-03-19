// ===== Database Entities ==== 

export interface Author {
    id: number;
    name: string;
    bio: string;
    created_at: string;
}

export interface Book {
    id: number;
    title: string;
    author_id: number;
    isbn: string;
    price: number;
    published_date?: string;
    description?: string;
    created_at: string;
}

export interface InventoryRecord {
    id: number;
    book_id: number;
    quantity: number;
    warehouse_location: string;
    updated_at: string;
}

// ----- Request Bodies -----
// These define what the client sends when creating or updating

export interface CreateAuthorRequest {
    name: string;
    bio: string;
}

export interface UpdateAuthorRequest {
    name?: string;
    bio?: string;
}

export interface CreateBookRequest {
    title: string;
    author_id: number;
    isbn: string;
    price: number;
    published_date?: string
    description?: string;
}

export interface UpdateBookRequest {
  title?: string;
  isbn?: string;
  price?: number;
  published_date?: string;
  description?: string;
}

export interface CreateInventoryRequest {
  book_id: number;
  quantity: number;
  warehouse_location: string;
}

export interface UpdateInventoryRequest {
  quantity?: number;
  warehouse_location?: string;
}

// ------ API Response and Wrappers ------

export interface ApiError {
    message: string;
    code: number;
    details?: string;
}

export interface ApiSuccess<T> {
    data: T;
}

export interface ApiListResponse<T> {
    data: T[];
    count: number;
}