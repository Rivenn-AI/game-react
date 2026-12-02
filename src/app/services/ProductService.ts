import axios from "axios";
import { serverApi } from "../../lib/config";
import { Product, ProductInquiry } from "../../lib/types/product";

class ProductService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  /** GET /product/all?order=&page=&limit=&productCollection=&productBrand=&search= */
  public async getProducts(input: ProductInquiry): Promise<Product[]> {
    try {
      // URLSearchParams qiymatlarni o'zi encode qiladi (masalan, "rtx 4090" -> "rtx+4090")
      const params = new URLSearchParams({
        order: input.order,
        page: String(input.page),
        limit: String(input.limit),
      });
      if (input.productCollection)
        params.append("productCollection", input.productCollection);
      if (input.productBrand) params.append("productBrand", input.productBrand);
      if (input.search) params.append("search", input.search);

      const url = `${this.path}/product/all?${params.toString()}`;
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getProducts:", err);
      throw err;
    }
  }

  /** GET /product/:id — retrieveAuth bor, shuning uchun cookie ham yuboramiz */
  public async getProduct(productId: string): Promise<Product> {
    try {
      const url = `${this.path}/product/${productId}`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, getProduct:", err);
      throw err;
    }
  }
}

export default ProductService;
