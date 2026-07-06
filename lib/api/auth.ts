const BASE_URL = "https://dummyjson.com";

type LoginPayload = {
  username: string;
  password: string;
};

export type AuthUser = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
};

export async function loginRequest({
  username,
  password,
}: LoginPayload): Promise<AuthUser> {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Username atau password salah");
  }

  return response.json();
}
