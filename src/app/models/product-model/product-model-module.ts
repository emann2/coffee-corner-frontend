export interface Product {
  _id?: string;

  name: string;

  description?: string;

  price: number;

  slug: string;

  imgURL?: string;

  isDeleted?: boolean;

  createdAt?: string;

  updatedAt?: string;
}

export interface CreateProductDto {
  name: string;
  description?: string;
  price: number;
  slug: string;
  imgURL?: string;
}

export interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  slug?: string;
  imgURL?: string;
}
