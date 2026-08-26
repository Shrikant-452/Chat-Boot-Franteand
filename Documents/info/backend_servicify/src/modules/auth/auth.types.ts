export interface TokenPair {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

export interface AuthenticatedUser {
  id: string;
  phone: string;
  is_new_user: boolean;
}
