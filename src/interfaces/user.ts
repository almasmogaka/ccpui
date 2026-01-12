export interface IAuthUser {
  id: number;
  role_id: number;
  surname: string;
  email: string;
  email_verified: string;
  status: string;
  last_seen: string;
  profile_url: string;
  redirect_url: string;
  role: IRole;
}

export interface IUser {
  id: number;
  surname: string;
  firstname?: string;
  phone_number?: string;
  email: string;
  email_verified: string;
  approved: string;
  last_seen?: string;
  created_at: string;
  role: IRole;
}

export interface IUserResp {
  code: string;
  status: string;
  message: string;
  email: string;
}

export interface IRole {
  id: number;
  name: string;
  sht_desc: string;
  desc: string;
}
