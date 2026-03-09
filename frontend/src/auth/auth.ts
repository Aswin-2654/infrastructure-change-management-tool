const TOKEN_KEY = "token";
const USER_KEY = "user";

/* ---------- SAVE AUTH ---------- */
export function saveAuth(response: any) {
  // Handle both token string and object response
  let token = response;
  let userInfo = null;
  
  // If response is an object with access_token
  if (response && typeof response === 'object' && response.access_token) {
    token = response.access_token;
    userInfo = response;
  }
  
  // Store token
  localStorage.setItem(TOKEN_KEY, token);
  
  // Decode and store user info from token if available
  if (userInfo && userInfo.email && userInfo.role) {
    localStorage.setItem(USER_KEY, JSON.stringify({
      email: userInfo.email,
      role: userInfo.role
    }));
  }
}

/* ---------- GET TOKEN ---------- */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

/* ---------- GET USER ---------- */
export function getUser() {
  const data = localStorage.getItem(USER_KEY);
  return data ? JSON.parse(data) : null;
}

/* ---------- GET ROLE ---------- */
export function getRole(): "REQUESTER" | "APPROVER" | null {
  const user = getUser();
  return user?.role ?? null;
}

/* ---------- LOGOUT ---------- */
export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.location.href = "/";
}
