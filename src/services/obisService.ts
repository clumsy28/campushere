import {
  absenceRecords,
  gradeRecords,
  registrationSummary,
  transcriptEntries,
} from "../data/mockData";

function delay() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 140);
  });
}

export async function getObisOverview() {
  await delay();
  return {
    grades: [...gradeRecords],
    transcript: [...transcriptEntries],
    absences: [...absenceRecords],
    registrationSummary,
  };
}

export const obisService = {
  getObisOverview,
};
