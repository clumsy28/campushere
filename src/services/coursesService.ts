import { initialCourses } from "../data/mockData";

function delay() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 120);
  });
}

export async function getCourses() {
  await delay();
  return [...initialCourses];
}

export async function getCourseById(courseId: string) {
  await delay();
  return initialCourses.find((course) => course.id === courseId) ?? null;
}

export const coursesService = {
  getCourses,
  getCourseById,
};
