import axios from "axios";
import { serverApi } from "../../lib/config";
import { Product, ProductInquiry } from "../../lib/types/product";

class ProductService {
  public async getProducts(input: ProductInquiry): Promise<Product[]> {
    let url = `${serverApi}/product/all?order=${input.order}&page=${input.page}&limit=${input.limit}`;
    if (input.productCollection)
      url += `&productCollection=${input.productCollection}`;
    if (input.productBrand) url += `&productBrand=${input.productBrand}`;
    if (input.search) url += `&search=${encodeURIComponent(input.search)}`;

    const result = await axios.get(url);
    return result.data;
  }

  // Everything the "Build your own PC" page can use
  public async getParts(): Promise<Product[]> {
    const result = await axios.get(`${serverApi}/product/parts`);
    return result.data;
  }

  public async getProduct(productId: string): Promise<Product> {
    // The cookie is sent so the backend can count the view of a logged in member
    const result = await axios.get(`${serverApi}/product/${productId}`, {
      withCredentials: true,
    });
    return result.data;
  }
}

export default ProductService;
