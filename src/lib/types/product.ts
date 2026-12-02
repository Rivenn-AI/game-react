import {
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
  productLeftCount: number;
  productDesc?: string;
  productImages: string[];
  productViews: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInquiry {
  order: "createdAt" | "productPrice" | "productViews";
  page: number;
  limit: number;
  productCollection?: ProductCollection;
  productBrand?: ProductBrand;
  search?: string;
}
