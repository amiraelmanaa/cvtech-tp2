/** Ce qu'on envoie à POST /Users/login */
export interface LoginCredentials {
  email: string;
  password: string;
}

/** Ce que renvoie LoopBack : "id" est le TOKEN d'accès. */
export interface LoginResponse {
  id: string; // le token
  ttl: number; // durée de vie (secondes)
  created: string;
  userId: number | string;
}
