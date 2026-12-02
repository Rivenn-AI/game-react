import axios from "axios";
import { serverApi } from "../../lib/config";
import {
  AuthResponse,
  LoginInput,
  Member,
  MemberInput,
  MemberUpdateInput,
} from "../../lib/types/member";

class MemberService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  /** GET /member/top-users — eng ko'p ball to'plagan 4 ta mijoz */
  public async getTopUsers(): Promise<Member[]> {
    try {
      const url = this.path + "/member/top-users";
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getTopUsers:", err);
      throw err;
    }
  }

  /** GET /member/store — GameStore (ADMIN) ma'lumotlari. Burak'dagi getRestaurant o'rniga */
  public async getStore(): Promise<Member> {
    try {
      const url = this.path + "/member/store";
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getStore:", err);
      throw err;
    }
  }

  /** POST /member/signup — javob: { member, accessToken }, token cookie'ga yoziladi */
  public async signup(input: MemberInput): Promise<Member> {
    try {
      const url = this.path + "/member/signup";
      const result = await axios.post<AuthResponse>(url, input, {
        withCredentials: true,
      });
      return result.data.member;
    } catch (err) {
      console.log("Error, signup:", err);
      throw err;
    }
  }

  /** POST /member/login — javob: { member, accessToken } */
  public async login(input: LoginInput): Promise<Member> {
    try {
      const url = this.path + "/member/login";
      const result = await axios.post<AuthResponse>(url, input, {
        withCredentials: true,
      });
      return result.data.member;
    } catch (err) {
      console.log("Error, login:", err);
      throw err;
    }
  }

  /** POST /member/logout — javob: { logout: true } */
  public async logout(): Promise<boolean> {
    try {
      const url = this.path + "/member/logout";
      const result = await axios.post(url, {}, { withCredentials: true });
      return result.data.logout;
    } catch (err) {
      console.log("Error, logout:", err);
      throw err;
    }
  }

  /** GET /member/detail — login bo'lgan a'zoning yangi ma'lumotlari (yangi API) */
  public async getMemberDetail(): Promise<Member> {
    try {
      const url = this.path + "/member/detail";
      const result = await axios.get(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, getMemberDetail:", err);
      throw err;
    }
  }

  /**
   * POST /member/update — multipart/form-data (rasm bo'lishi mumkin).
   * DIQQAT: GameStore backend javobni { result: member } ichida qaytaradi.
   * Faqat to'ldirilgan maydonlarni yuboramiz, aks holda bo'sh qiymat bazadagini o'chirib yuboradi.
   */
  public async updateMember(input: MemberUpdateInput): Promise<Member> {
    try {
      const formData = new FormData();
      if (input.memberNick) formData.append("memberNick", input.memberNick);
      if (input.memberPhone) formData.append("memberPhone", input.memberPhone);
      if (input.memberAddress !== undefined)
        formData.append("memberAddress", input.memberAddress);
      if (input.memberDesc !== undefined)
        formData.append("memberDesc", input.memberDesc);
      if (input.memberImage) formData.append("memberImage", input.memberImage);

      const result = await axios.post(`${this.path}/member/update`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });
      return result.data.result;
    } catch (err) {
      console.log("Error, updateMember:", err);
      throw err;
    }
  }
}

export default MemberService;
