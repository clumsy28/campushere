import { demoStudent } from "../data/mockData";
import type { StudentProfile } from "../types";

const DELAY_MS = 180;

export interface LoginPayload {
  studentNumber: string;
  password: string;
}

function wait() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, DELAY_MS);
  });
}

export async function login({
  studentNumber,
  password,
}: LoginPayload): Promise<StudentProfile> {
  await wait();

  if (
    studentNumber === demoStudent.studentNumber &&
    password === demoStudent.nationalId
  ) {
    return demoStudent;
  }

  throw new Error("INVALID_CREDENTIALS");
}

export async function getSessionProfile() {
  await wait();
  return demoStudent;
}

export const authService = {
  login,
  getSessionProfile,
};
