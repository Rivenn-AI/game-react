import axios from "axios";
import { serverApi } from "../../lib/config";
import { AdminOrder, Dashboard, ProductFormInput } from "../../lib/types/admin";
import { Member } from "../../lib/types/member";
import { Order } from "../../lib/types/order";
import { Product } from "../../lib/types/product";
import { MemberStatus } from "../../lib/enums/member.enum";
import { ProductStatus } from "../../lib/enums/product.enum";

const adminApi = `${serverApi}/api/admin`;
const withCookie = { withCredentials: true };

// The backend checks on every request that the member is the admin
class AdminService {
  public async getDashboard(): Promise<Dashboard> {
    const result = await axios.get(`${adminApi}/dashboard`, withCookie);
    return result.data;
  }

  public async getProducts(): Promise<Product[]> {
    const result = await axios.get(`${adminApi}/product/all`, withCookie);
    return result.data;
  }

  public async createProduct(
    input: ProductFormInput,
    images: File[],
  ): Promise<Product> {
    const result = await axios.post(
      `${adminApi}/product/create`,
      this.toFormData(input, images),
      withCookie,
    );
    return result.data;
  }

  // keptImages: the old images that stay on the product
  public async updateProduct(
    productId: string,
    input: ProductFormInput,
    images: File[],
    keptImages: string[],
  ): Promise<Product> {
    const formData = this.toFormData(input, images);
    formData.append("keptImages", JSON.stringify(keptImages));
    const result = await axios.post(
      `${adminApi}/product/${productId}`,
      formData,
      withCookie,
    );
    return result.data;
  }

  public async updateProductStatus(
    productId: string,
    productStatus: ProductStatus,
  ): Promise<Product> {
    const result = await axios.post(
      `${adminApi}/product/${productId}`,
      { productStatus },
      withCookie,
    );
    return result.data;
  }

  public async getOrders(): Promise<AdminOrder[]> {
    const result = await axios.get(`${adminApi}/order/all`, withCookie);
    return result.data;
  }

  public async shipOrder(orderId: string): Promise<Order> {
    const result = await axios.post(
      `${adminApi}/order/ship`,
      { orderId },
      withCookie,
    );
    return result.data;
  }

  public async getUsers(): Promise<Member[]> {
    const result = await axios.get(`${adminApi}/user/all`, withCookie);
    return result.data;
  }

  public async updateUserStatus(
    memberId: string,
    memberStatus: MemberStatus,
  ): Promise<Member> {
    const result = await axios.post(
      `${adminApi}/user/edit`,
      { _id: memberId, memberStatus },
      withCookie,
    );
    return result.data;
  }

  // Files can only be sent as FormData
  private toFormData(input: ProductFormInput, images: File[]): FormData {
    const formData = new FormData();
    Object.entries(input).forEach(([name, value]) => formData.append(name, value));
    images.forEach((image) => formData.append("productImages", image));
    return formData;
  }
}

export default AdminService;
