
export interface StudentRecord {
  id: string;
  lastName: string;
  firstName: string;
  grade: number;
  summary: string;
  feedback: string;
}

export interface AppState {
  isLoggedIn: boolean;
  isAdmin: boolean;
  currentUser: StudentRecord | null;
  error: string | null;
}
