import {
  attendanceCodeRegistry,
  initialAttendanceRecords,
  initialCourses,
} from "../data/mockData";
import type { AttendanceRecord } from "../types";

let attendanceRecords = [...initialAttendanceRecords];

function delay() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 160);
  });
}

export async function getAttendanceRecords() {
  await delay();
  return [...attendanceRecords].sort((a, b) => b.date.localeCompare(a.date));
}

async function createAttendance(
  match: { code: string; qrPayload: string; courseCode: string } | undefined,
  method: "qr" | "code",
  rawValue: string,
): Promise<AttendanceRecord> {
  await delay();

  const course = initialCourses.find((item) => item.code === match?.courseCode);
  const now = new Date().toISOString();

  const record: AttendanceRecord = {
    id: `att-${Date.now()}`,
    courseCode: match?.courseCode ?? "UNKNOWN",
    courseName: course?.title ?? { tr: "Gecersiz Ders", en: "Invalid Course" },
    instructor: course?.instructor ?? "System",
    date: now,
    status: match ? "present" : "failed",
    method,
    codeUsed: rawValue,
  };

  attendanceRecords = [record, ...attendanceRecords];
  return record;
}

export async function submitAttendanceCode(code: string) {
  const normalized = code.trim().toUpperCase();
  const match = attendanceCodeRegistry.find((item) => item.code === normalized);
  return createAttendance(match, "code", normalized);
}

export async function submitAttendanceQr(payload: string) {
  const normalized = payload.trim().toLowerCase();
  const match = attendanceCodeRegistry.find(
    (item) => item.qrPayload.toLowerCase() === normalized,
  );
  return createAttendance(match, "qr", normalized);
}

export const attendanceService = {
  getAttendanceRecords,
  submitAttendanceCode,
  submitAttendanceQr,
};
