"use client";

import React, { useState } from "react";
import InputForm from "@/components/InputForm";
import A4Preview from "@/components/A4Preview";
import { FormData } from "../types";
import { BackgroundGradientAnimation } from "../components/ui/background-gradient-animation";

const getInitialState = (): FormData => {
  const today = new Date();
  const formattedToday = today.toISOString().split("T")[0];

  // Calculate the date 7 days ago
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);
  const formattedExpDate = sevenDaysAgo.toISOString().split("T")[0];

  return {
    courseCode: "ETE",
    courseName: "Sessional Based on ETE",
    experimentNo: "01",
    experimentName: "",
    studentName: "Md. Azmayeen Fayekh",
    studentRoll: "2304003",
    studentSession: "2023-24",
    teacherName: "Dr. Md. Kamal Hosain",
    teacherPosition: "Professor",
    department: "Dept. of ETE, RUET",
    dateOfExperiment: formattedExpDate, // Sets to 7 days ago
    dateOfSubmission: formattedToday, // Sets to today
  };
};

export default function CoverPageGenerator() {
  const [formData, setFormData] = useState<FormData>(getInitialState());

  const handlePrint = () => {
    window.print();
  };

  // This is a fallback handler required by the InputForm prop types,
  // but the Smart Logic inside InputForm will mostly handle updates.
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white dark:bg-gray-800">
      <InputForm
        formData={formData}
        setFormData={setFormData} // <--- Crucial: Passing the setter
        handleChange={handleChange}
        onPrint={handlePrint}
      />

      {/* Preview Section */}
      <div className="flex-1 p-8 flex justify-center overflow-auto z-50">
        <A4Preview formData={formData} />
      </div>
    </div>
  );
}
