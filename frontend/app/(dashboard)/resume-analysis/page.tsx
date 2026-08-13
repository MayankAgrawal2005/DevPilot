// import ResumeUpload from "@/components/resume/ResumeUpload";
// import ResumeList from "@/components/resume/ResumeList";

// export default function ResumeAnalysisPage() {
//   return (
//     <div className="container mx-auto space-y-6 py-6">
//       <ResumeUpload />

//       <ResumeList />
//     </div>
//   );
// }/



"use client";

import { useState } from "react";

import ResumeUpload from "@/components/resume/ResumeUpload";
import ResumeList from "@/components/resume/ResumeList";

export default function ResumeAnalysisPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="container mx-auto space-y-6 py-6">
      <ResumeUpload
        onUploadSuccess={handleUploadSuccess}
      />

      <ResumeList refreshKey={refreshKey} />
    </div>
  );
}