import {
  ComponentType,
  ProductBrand,
  ProductCollection,
  ProductStatus,
} from "../enums/product.enum";

export interface Product {
  _id: string;
  productStatus: ProductStatus;
  productCollection: ProductCollection;
  productName: string;
  productBrand: ProductBrand;
  productPrice: number;
  productDiscount?: number; // %
  productLeftCount: number;
  productDesc?: string;
  productImages: string[];
  productViews: number;
  // Only for the "Build your own PC" page
  componentType?: ComponentType | null;
  socket?: string | null;
  ramType?: string | null;
  wattage?: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductInquiry {
  order: string;
  page: number;
  limit: number;
  productCollection?: ProductCollection;
  productBrand?: ProductBrand;
  search?: string;
}
