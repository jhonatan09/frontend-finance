export interface Category {
  id: string;
  name: string;
  description: string | null;
  userId: string;
}

export interface CreateCategoryData {
  name: string;
  description?: string;
}

export interface UpdateCategoryData {
  name?: string;
  description?: string | null;
}
