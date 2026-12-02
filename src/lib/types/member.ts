import { MemberStatus, MemberType } from "../enums/member.enum";

export interface Member {
  _id: string;
  memberType: MemberType;
  memberStatus: MemberStatus;
  memberNick: string;
  memberPhone: string;
  memberAddress?: string | null;
  memberDesc?: string | null;
  memberImage?: string | null;
  memberPoints: number;
  createdAt: string;
  updatedAt: string;
}

export interface MemberInput {
  memberNick: string;
  memberPhone: string;
  memberPassword: string;
}

export interface LoginInput {
  memberNick: string;
  memberPassword: string;
}

export interface MemberUpdateInput {
  memberNick?: string;
  memberPhone?: string;
  memberAddress?: string;
  memberDesc?: string;
  memberImage?: File;
}

/** Backend login/signup javobi: { member, accessToken } */
export interface AuthResponse {
  member: Member;
  accessToken: string;
}
