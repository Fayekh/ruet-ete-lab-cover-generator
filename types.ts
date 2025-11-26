export interface FormData {
  courseCode: string;
  courseName: string;
  experimentNo: string;
  experimentName: string;
  studentName: string;
  studentRoll: string;
  studentSession: string;
  teacherName: string;
  teacherPosition: string;
  department: string;
  dateOfExperiment: string;
  dateOfSubmission: string;
}

export interface PresetDataItem {
  courseCode: string;
  courseName: string;
  teacherName: string;
  teacherPosition: string;
  department: string;
  experimentName: string; // <-- ADDED this field
}

export type PresetDataKey = keyof PresetDataItem;