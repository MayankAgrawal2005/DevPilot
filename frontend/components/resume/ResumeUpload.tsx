// "use client";

// import { useState } from "react";
// import { Loader2, Upload } from "lucide-react";

// import { uploadResume } from "@/services/resume.service";
// import { showSuccess, showError } from "@/lib/toast";
// import { getErrorMessage } from "@/lib/error";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// interface ResumeUploadProps {
//   onUploadSuccess: () => void;
// }

// const ResumeUpload = ({
//   onUploadSuccess,
// }: ResumeUploadProps) => {
//   const [title, setTitle] = useState("");

//   const [file, setFile] = useState<File | null>(null);

//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     if (!e.target.files?.length) return;

//     setFile(e.target.files[0]);
//   };

//   const validate = () => {
//     if (!title.trim()) {
//       showError("Resume title is required.");
//       return false;
//     }

//     if (!file) {
//       showError("Please select a PDF resume.");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     if (!validate()) return;

//     setLoading(true);

//     try {
//       const response = await uploadResume({
//         title,
//        file: file!,
//       });

//       showSuccess(response.message);

//       setTitle("");
//       setFile(null);

//       const fileInput = document.getElementById(
//         "resume"
//       ) as HTMLInputElement;

//       if (fileInput) {
//         fileInput.value = "";
//       }
//       onUploadSuccess();
//     } catch (error) {
//       showError(getErrorMessage(error));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Card className="mx-auto w-full max-w-2xl">
//       <CardHeader>
//         <CardTitle>Upload Resume</CardTitle>

//         <CardDescription>
//           Upload your resume to get AI-powered
//           analysis.
//         </CardDescription>
//       </CardHeader>

//       <CardContent>
//         <form
//           onSubmit={handleSubmit}
//           className="space-y-6"
//         >
//           <div className="space-y-2">
//             <Label htmlFor="title">
//               Resume Title
//             </Label>

//             <Input
//               id="title"
//               type="text"
//               placeholder="Frontend Developer Resume"
//               value={title}
//               onChange={(e) =>
//                 setTitle(e.target.value)
//               }
//             />
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="resume">
//               Resume (PDF)
//             </Label>

//             <Input
//               id="resume"
//               type="file"
//               accept=".pdf"
//               onChange={handleFileChange}
//             />

//             {file && (
//               <p className="text-muted-foreground text-sm">
//                 Selected File: {file.name}
//               </p>
//             )}
//           </div>

//           <Button
//             type="submit"
//             className="w-full"
//             disabled={loading}
//           >
//             {loading ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Uploading...
//               </>
//             ) : (
//               <>
//                 <Upload className="mr-2 h-4 w-4" />
//                 Upload Resume
//               </>
//             )}
//           </Button>
//         </form>
//       </CardContent>
//     </Card>
//   );
// };

// export default ResumeUpload;

"use client";

import { useState } from "react";
import {
  Loader2,
  Upload,
  FileText,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

import { uploadResume } from "@/services/resume.service";
import { showSuccess, showError } from "@/lib/toast";
import { getErrorMessage } from "@/lib/error";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface ResumeUploadProps {
  onUploadSuccess: () => void;
}

const ResumeUpload = ({
  onUploadSuccess,
}: ResumeUploadProps) => {
  const [title, setTitle] = useState("");
  const [file, setFile] =
    useState<File | null>(null);
  const [loading, setLoading] =
    useState(false);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files?.length) return;
    setFile(e.target.files[0]);
  };

  const validate = () => {
    if (!title.trim()) {
      showError("Resume title is required.");
      return false;
    }

    if (!file) {
      showError("Please select a PDF resume.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const response = await uploadResume({
        title,
        file: file!,
      });

      showSuccess(response.message);

      setTitle("");
      setFile(null);

      const input =
        document.getElementById(
          "resume"
        ) as HTMLInputElement;

      if (input) input.value = "";

      onUploadSuccess();
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Upload Card */}
      <Card className="lg:col-span-2">
        <CardContent className="p-6">
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-full bg-violet-100 p-2.5">
                <FileText className="h-5 w-5 text-violet-600" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  Upload Resume
                </h2>
                <p className="text-muted-foreground text-sm">
                  Get AI-powered ATS analysis
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="title">
                Resume Title
              </Label>

              <Input
                id="title"
                placeholder="Frontend Developer Resume"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="resume">
                Resume PDF
              </Label>

              <label
                htmlFor="resume"
                className="flex h-14 cursor-pointer items-center justify-between rounded-lg border border-dashed bg-muted/30 px-4 transition hover:border-violet-400 hover:bg-violet-50"
              >
                <div className="flex items-center gap-3">
                  <Upload className="h-5 w-5 text-violet-600" />

                  <span className="text-sm">
                    {file
                      ? file.name
                      : "Choose PDF"}
                  </span>
                </div>

                <span className="text-muted-foreground text-xs">
                  PDF
                </span>
              </label>

              <input
                id="resume"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="h-11 w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Resume
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* AI Tips */}
      <Card className="hidden lg:block">
        <CardContent className="flex h-full flex-col p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-full bg-violet-100 p-2">
              <Lightbulb className="h-5 w-5 text-violet-600" />
            </div>

            <h3 className="text-xl font-bold">
              AI Resume Tips
            </h3>
          </div>

          <div className="space-y-4">
            {[
              "Keep it 1 page",
              "Use measurable achievements",
              "Upload as PDF only",
            ].map((tip) => (
              <div
                key={tip}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500" />
                <p className="text-sm">{tip}</p>
              </div>
            ))}
          </div>

          <div className="mt-auto rounded-xl border border-violet-200 bg-violet-50 p-4">
            <p className="text-sm text-violet-700">
              Ideal length
            </p>

            <h4 className="text-3xl font-bold text-violet-600">
              1 page
            </h4>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResumeUpload;