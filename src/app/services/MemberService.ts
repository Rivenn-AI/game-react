import axios from "axios";
import { serverApi } from "../../lib/config";
import {
  LoginInput,
  Member,
  MemberInput,
  MemberUpdateInput,
} from "../../lib/types/member";

class MemberService {
  public async getTopUsers(): Promise<Member[]> {
    const result = await axios.get(`${serverApi}/member/top-users`);
    return result.data;
  }

  public async getStore(): Promise<Member> {
    const result = await axios.get(`${serverApi}/member/store`);
    return result.data;
  }

  public async signup(input: MemberInput): Promise<Member> {
    const result = await axios.post(`${serverApi}/member/signup`, input, {
      withCredentials: true,
    });
    return result.data.member;
  }

  public async login(input: LoginInput): Promise<Member> {
    const result = await axios.post(`${serverApi}/member/login`, input, {
      withCredentials: true,
    });
    return result.data.member;
  }

  public async forgotPassword(memberEmail: string): Promise<void> {
    await axios.post(`${serverApi}/member/password/forgot`, { memberEmail });
  }

  public async resetPassword(
    token: string,
    memberPassword: string,
  ): Promise<void> {
    await axios.post(
      `${serverApi}/member/password/reset`,
      { token, memberPassword },
      { withCredentials: true },
    );
  }

  public async logout(): Promise<boolean> {
    const result = await axios.post(
      `${serverApi}/member/logout`,
      {},
      { withCredentials: true },
    );
    return result.data.logout;
  }

  public async getMemberDetail(): Promise<Member> {
    const result = await axios.get(`${serverApi}/member/detail`, {
      withCredentials: true,
    });
    return result.data;
  }

  public async updateMember(input: MemberUpdateInput): Promise<Member> {
    const formData = new FormData();
    formData.append("memberNick", input.memberNick || "");
    formData.append("memberPhone", input.memberPhone || "");
    formData.append("memberEmail", input.memberEmail || "");
    formData.append("memberAddress", input.memberAddress || "");
    formData.append("memberDesc", input.memberDesc || "");
    formData.append("memberImage", input.memberImage || "");

    const result = await axios.post(`${serverApi}/member/update`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
    return result.data.result;
  }
}

export default MemberService;
