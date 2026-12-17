interface LoginResponse {
  token: string;
}

export async function login(): Promise<LoginResponse> {
  const res = await fetch("https://node-scamper.agiletechnologies.in/#/Auth/login");
  return res.json();
}