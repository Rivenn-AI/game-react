import axios from "axios";
import { serverApi } from "../../lib/config";
import { Product, ProductInquiry } from "../../lib/types/product";

class ProductService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  /// *** 3 *** BACKENDDAN MA'LUMOT OLIB KELISH
  public async getProducts(input: ProductInquiry): Promise<Product[]> {
    try {
      let url = `${this.path}/product/all?order=${input.order}&page=${input.page}&limit=${input.limit}`;
      if (input.productCollection)
        url += `&productCollection=${input.productCollection}`;
      if (input.productBrand) url += `&productBrand=${input.productBrand}`;
      if (input.search) url += `&search=${input.search}`;

      const result = await axios.get(url);
      console.log("getProducts", result);

      return result.data;
    } catch (err) {
      console.log("Error, getProducts", err);
      throw err;
    }
  }

  public async getProduct(productId: string): Promise<Product> {
    try {
      const url = `${this.path}/product/${productId}`;
      // Cookie yuboramiz — login bo'lgan bo'lsa backend ko'rishni (view) hisoblaydi
      const result = await axios.get(url, { withCredentials: true });
      console.log("getProduct", result);

      return result.data;
    } catch (err) {
      console.log("Error, getProduct", err);
      throw err;
    }
  }
}

export default ProductService;
