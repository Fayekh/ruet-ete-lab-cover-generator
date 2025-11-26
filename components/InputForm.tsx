import React, { ChangeEvent, useMemo } from "react";
import { Printer } from "lucide-react";
import { FormData } from "../types";
import { COURSES_DB, STUDENTS_DB } from "@/lib/PRESET_DATA";
import AutocompleteInput from "./AutocompleteInput";

interface InputFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  handleChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onPrint: () => void;
}

export default function InputForm({
  formData,
  setFormData,
  handleChange,
  onPrint,
}: InputFormProps) {
  // --- 0. PREPARE UNIQUE LISTS ---
  // Fixes duplicate teacher names in the dropdown
  const uniqueTeachers = useMemo(() => {
    return COURSES_DB.filter(
      (item, index, self) =>
        index === self.findIndex((t) => t.teacherName === item.teacherName)
    );
  }, []);

  // --- 1. HANDLING TYPING (Manual Entry Logic) ---
  const handleSmartChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    let newData = { ...formData, [name]: value };

    // A. Course Code -> Fill Course Info
    if (name === "courseCode") {
      const match = COURSES_DB.find((item) => item.courseCode === value);
      if (match) {
        newData.courseName = match.courseName;
        newData.teacherName = match.teacherName;
        newData.teacherPosition = match.teacherPosition;
        newData.department = match.department;
      }
    }
    // B. Student Roll -> Fill Student Info
    else if (name === "studentRoll") {
      const match = STUDENTS_DB.find((s) => s.roll === value);
      if (match) {
        newData.studentName = match.name;
        newData.studentSession = match.session;
      }
    }
    // C. Teacher Name -> Fill Post & Dept
    else if (name === "teacherName") {
      const match = COURSES_DB.find((item) => item.teacherName === value);
      if (match) {
        newData.teacherPosition = match.teacherPosition;
        newData.department = match.department;
      }
    }

    setFormData(newData);
  };

  // --- 2. HANDLING CLICK SELECTION (Dropdown Logic) ---
  const handlePresetSelect = (item: any) => {
    let newData = { ...formData };

    // If item comes from COURSES_DB (has courseCode)
    if ("courseCode" in item) {
      newData.courseCode = item.courseCode;
      newData.courseName = item.courseName;
      newData.teacherName = item.teacherName;
      newData.teacherPosition = item.teacherPosition;
      newData.department = item.department;

      if (item.experimentName) {
        newData.experimentName = item.experimentName;
      }
    }

    // If item comes from STUDENTS_DB (has roll)
    if ("roll" in item) {
      newData.studentName = item.name;
      newData.studentRoll = item.roll;
      newData.studentSession = item.session;
    }

    setFormData(newData);
  };

  const inputClasses =
    "w-full p-2 border rounded text-white bg-gray-700/50 border-gray-600 placeholder-gray-400 focus:ring-indigo-500 focus:border-indigo-500";
  const dateInputClasses =
    "w-full p-1 border rounded text-white bg-gray-700/50 border-gray-600 focus:ring-indigo-500 focus:border-indigo-500";

  return (
    <>
      <style>{`
        /* Print Styles */
        @media print {
          @page { size: A4; margin: 0; }
          body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; background-color: white !important; }
          html, body { height: 100%; overflow: hidden; }
        }

        /* --- CUSTOM SCROLLBAR STYLING --- */
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #111827;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #374151; 
          border-radius: 20px;
          border: 1px solid #111827;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #6366f1;
        }
      `}</style>

      <div className="custom-scrollbar w-full md:w-[400px] bg-gray-900 border-r border-gray-700 shadow-2xl p-6 h-auto md:h-screen md:overflow-y-auto relative md:sticky top-0 print:hidden z-10">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-1">
            Cover Page Settings
          </h2>
        </div>

        <div className="space-y-4 text-sm">
          {/* Course Info */}
          <div className="p-3 bg-indigo-900/50 rounded border border-indigo-700 space-y-3">
            <h3 className="font-bold text-indigo-300 text-xs uppercase">
              Course Info
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <AutocompleteInput
                name="courseCode"
                value={formData.courseCode}
                onChange={handleSmartChange}
                suggestions={COURSES_DB}
                getDisplayValue={(item) => item.courseCode}
                onSelect={handlePresetSelect}
                placeholder="Course Code"
                className={inputClasses}
              />

              <input
                type="text"
                name="experimentNo"
                value={formData.experimentNo}
                onChange={handleSmartChange}
                placeholder="Exp No"
                className={inputClasses}
              />
            </div>

            <AutocompleteInput
              name="courseName"
              value={formData.courseName}
              onChange={handleSmartChange}
              suggestions={COURSES_DB}
              getDisplayValue={(item) => item.courseName}
              onSelect={handlePresetSelect}
              placeholder="Course Name"
              className={inputClasses}
            />

            <AutocompleteInput
              name="experimentName"
              value={formData.experimentName}
              onChange={handleSmartChange}
              suggestions={COURSES_DB}
              getDisplayValue={(item) => item.experimentName}
              onSelect={handlePresetSelect}
              placeholder="Experiment Name"
              className={inputClasses}
            />
          </div>

          {/* Student Info */}
          <div className="p-3 bg-teal-900/50 rounded border border-teal-700 space-y-3">
            <h3 className="font-bold text-teal-300 text-xs uppercase">
              Student Info
            </h3>

            <AutocompleteInput
              name="studentName"
              value={formData.studentName}
              onChange={handleSmartChange}
              suggestions={STUDENTS_DB}
              getDisplayValue={(item) => item.name}
              onSelect={handlePresetSelect}
              placeholder="Student Name"
              className={inputClasses}
            />

            <div className="grid grid-cols-2 gap-2">
              <AutocompleteInput
                name="studentRoll"
                value={formData.studentRoll}
                onChange={handleSmartChange}
                suggestions={STUDENTS_DB}
                getDisplayValue={(item) => item.roll}
                onSelect={handlePresetSelect}
                placeholder="Roll"
                className={inputClasses}
              />

              <input
                type="text"
                name="studentSession"
                value={formData.studentSession}
                onChange={handleSmartChange}
                placeholder="Session"
                className={inputClasses}
              />
            </div>
          </div>

          {/* Teacher Info */}
          <div className="p-3 bg-purple-900/50 rounded border border-purple-700 space-y-3">
            <h3 className="font-bold text-purple-300 text-xs uppercase">
              Teacher Info
            </h3>

            <AutocompleteInput
              name="teacherName"
              value={formData.teacherName}
              onChange={handleSmartChange}
              suggestions={uniqueTeachers}
              getDisplayValue={(item) => item.teacherName}
              onSelect={handlePresetSelect}
              placeholder="Teacher Name"
              className={inputClasses}
            />

            <input
              type="text"
              name="teacherPosition"
              value={formData.teacherPosition}
              onChange={handleChange}
              placeholder="Position"
              className={inputClasses}
            />
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="Department"
              className={inputClasses}
            />
          </div>

          {/* Dates */}
          <div className="p-3 bg-amber-900/50 rounded border border-amber-700 space-y-3">
            <h3 className="font-bold text-amber-300 text-xs uppercase">
              Dates
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] block text-gray-400">
                  Exp Date
                </label>
                <input
                  type="date"
                  name="dateOfExperiment"
                  value={formData.dateOfExperiment}
                  onChange={handleChange}
                  className={dateInputClasses}
                />
              </div>
              <div>
                <label className="text-[10px] block text-gray-400">
                  Sub Date
                </label>
                <input
                  type="date"
                  name="dateOfSubmission"
                  value={formData.dateOfSubmission}
                  onChange={handleChange}
                  className={dateInputClasses}
                />
              </div>
            </div>
          </div>

          {/* Print Button */}
          <button
            onClick={onPrint}
            className="w-full mt-4 bg-gray-800 hover:bg-gray-800 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <Printer size={18} /> Print / Save as PDF
          </button>

          {/* Watermark Footer */}
          <div className="mt-8 mb-4 text-center">
            <p className="text-[12px] font-mono text-gray-500 opacity-50 select-none tracking-wider">
              Developed by <span className="text-indigo-400 font-bold">03</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
