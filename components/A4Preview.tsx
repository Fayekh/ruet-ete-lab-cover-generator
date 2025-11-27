import React from "react";
import RuetLogo from "./RuetLogo";
import { FormData } from "../types";

interface A4PreviewProps {
  formData: FormData;
}

export default function A4Preview({ formData }: A4PreviewProps) {
  // New utility function to format the date
  const formatDate = (dateString: string): string => {
    if (!dateString) return "";

    // Assumes dateString is in a valid format like YYYY-MM-DD
    const date = new Date(dateString);

    // Check for invalid date (e.g., if the input string was malformed)
    if (isNaN(date.getTime())) return dateString;

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month is 0-indexed!
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  };

  return (
    <div className="flex-1 bg-white-200 p-8 flex justify-center items-start overflow-auto print:p-0 print:m-0 print:bg-white print:overflow-visible">
      <div
        className="bg-white shadow-2xl print:shadow-none relative flex flex-col items-center text-center text-black font-serif"
        style={{
          width: "210mm",
          minHeight: "297mm",
          padding: "18.68mm 25.4mm",
          boxSizing: "border-box",
        }}
      >
        <div className="w-full flex flex-col items-center mb-3">
          <p className="text-sm italic mb-7 font-bell">
            Heaven's Light is Our Guide
          </p>
          <h1 className="text-xl font-calisto font-bold tracking-wide mb-4 leading-tight">
            Rajshahi University of Engineering & Technology
          </h1>
          <RuetLogo />
        </div>
        <div className="w-full space-y-6 grow">
          <div className="text-center">
            <div className="text-xl font-lucida font-bold border-b border-black px-4 pb-5">
              {formData.courseCode}: {formData.courseName}
            </div>

            <div className="mt-2">
              <h3 className="text-lg font-gothic font-bold decoration-2 underline-offset-4">
                Experiment No. {formData.experimentNo}
              </h3>
            </div>

            <div className="mt-4 border-b border-black px-2 pb-5 flex justify-center w-full">
              <div className="font-times text-lg text-center max-w-prose leading-normal">
                <span className="font-bold">Experiment Name:</span>{" "}
                {formData.experimentName}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-start w-full mt-5 px-2">
            <div className="text-left pl-5">
              <p className="font-times font-bold text-[17px] mb-2">
                Submitted by:
              </p>
              <div className="space-y-1">
                <p className="font-times text-[15px]">{formData.studentName}</p>
                <p className="font-times text-[15px]">
                  Roll: {formData.studentRoll}
                </p>
                <p className="font-times text-[15px]">
                  Session: {formData.studentSession}
                </p>
              </div>
            </div>

            <div className="text-right pr-5">
              <p className="font-bold font-times text-[17px] mb-2">
                Submitted to:
              </p>
              <div className="space-y-1">
                <p className="font-times text-[15px]">{formData.teacherName}</p>
                <p className="text-[15px] font-times">
                  {formData.teacherPosition}
                </p>
                <p className="text-[15px] font-times">{formData.department}</p>
              </div>
            </div>
          </div>

          {/*Dates*/}
          <div className="w-full mt-8 flex justify-center border-b border-black pb-10">
            <div className="space-y-1">
              <p className="text-[15px] font-times font-bold">
                Date of Experiment:{" "}
                <span className="font-normal">
                  {formatDate(formData.dateOfExperiment)}
                </span>
              </p>
              <p className="text-[15px] font-bold font-times">
                Date of Submission:{" "}
                <span className="font-normal">
                  {formatDate(formData.dateOfSubmission)}
                </span>
              </p>
            </div>
          </div>
          {/*Review*/}
          <div className="w-full mt-[-12]">
            <div className="flex justify-between items-start w-full mt-5 px-2">
              <div className="text-left pl-5">
                <p className="font-times text-[15px] mb-[-15] border-b border-black">
                  Report
                </p>
              </div>
              <div className="text-center">
                <p className="font-times text-[15px] mb-[-15]">
                  (Teacher's Section)
                </p>
              </div>
              <div className="text-right pr-5">
                <p className=" font-times text-[15px] mb-[-15] border-b border-black">
                  Viva
                </p>
              </div>
            </div>
          </div>

          <div className="w-full">
            <div className="flex justify-between items-start w-full px-2">
              <div className="text-left flex flex-col">
                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Excellent</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Very Good</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Good</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Average</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Poor</p>
                </div>
              </div>

              <div className="text-right flex flex-col">
                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Excellent</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Very Good</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Good</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Average</p>
                </div>

                <div className="flex items-center">
                  <div className="w-2 h-2 border border-black ml-4 mr-2 bg-white"></div>
                  <p className="font-times text-[15px]">Poor</p>
                </div>
              </div>
            </div>
            <div className="mt-[-32px] flex justify-center pb-5">
              <div className="flex flex-col items-center">
                <div className="w-[150px]  border-b border-black"></div>
                <p className="font-times text-[15px] mt-[12px]">Signature</p>
              </div>
            </div>
          </div>
        </div>{" "}
      </div>
    </div>
  );
}
