"use client";

import { useEffect, useState } from "react";

import { FileText, Loader2, ExternalLink, Trash2, Pencil, Sparkles,Upload ,ChevronDown, ChevronUp , Download
} from "lucide-react";

import {getUserResumes,deleteResume,updateResume,type Resume,} from "@/services/resume.service";
import { downloadResumeReport } from "@/services/resume-analysis.service";
import {analyzeResume, getResumeAnalysis, type ResumeAnalysis,} from "@/services/resume-analysis.service";

import { showError, showSuccess } from "@/lib/toast";
import { getErrorMessage } from "@/lib/error";

import { Button } from "@/components/ui/button";

import { Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";




interface ResumeListProps {
  refreshKey: number;
}

const ResumeList = ({
  refreshKey,
}: ResumeListProps) => {
  // ==========================================
  // Resume states
  // ==========================================

  const [resumes, setResumes] = useState<Resume[]>([]);

  const [loading, setLoading] =  useState(true);

  // ==========================================
  // Delete states
  // ==========================================

  const [deletingId, setDeletingId] = useState<string | null>(null);

  // ==========================================
  // Edit states
  // ==========================================

  const [editingId, setEditingId] =  useState<string | null>(null);

  const [editTitle, setEditTitle] = useState("");

  const [editFile, setEditFile] = useState<File | undefined>(undefined);

  const [updating, setUpdating] =useState(false);

  // ==========================================
  // Analysis states
  // ==========================================

  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  const [analysisProgress, setAnalysisProgress] =useState(0);

  const [analysisStage, setAnalysisStage] = useState("");

  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysis | null>(null);

  const [viewingId, setViewingId] = useState<string | null>(null);


  const [showDetails, setShowDetails] =useState(false);

  const [selectedResumeId, setSelectedResumeId] =
  useState<string | null>(null);

  const [downloadingId, setDownloadingId] =
  useState<string | null>(null);


  // ==========================================
  // Fetch resumes
  // ==========================================

  const fetchResumes = async () => {
    try {
      setLoading(true);

      const response =
        await getUserResumes();

      setResumes(response.data);
    } catch (error) {
      showError(
        getErrorMessage(error)
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Delete resume
  // ==========================================

  const handleDelete = async (
    resumeId: string
  ) => {
    try {
      setDeletingId(resumeId);

      const response =
        await deleteResume(resumeId);

      showSuccess(response.message);

      // If the deleted resume was being shown
      // in analysis, remove its result.
      if (
        analysisResult?.resumeId ===
        resumeId
      ) {
        setAnalysisResult(null);
      }

      await fetchResumes();
    } catch (error) {
      showError(
        getErrorMessage(error)
      );
    } finally {
      setDeletingId(null);
    }
  };

  // ==========================================
  // Start editing
  // ==========================================

  const handleEdit = (
    resume: Resume
  ) => {
    setEditingId(resume.id);

    setEditTitle(resume.title);

    setEditFile(undefined);
  };

  // ==========================================
  // Cancel editing
  // ==========================================

  const handleCancelEdit = () => {
    setEditingId(null);

    setEditTitle("");

    setEditFile(undefined);
  };

  // ==========================================
  // Update resume
  // ==========================================

  const handleUpdate = async () => {
    if (!editingId) {
      return;
    }

    if (!editTitle.trim()) {
      showError(
        "Resume title is required."
      );

      return;
    }

    try {
      setUpdating(true);

      const response =
        await updateResume(
          editingId,
          editTitle.trim(),
          editFile
        );
showSuccess(response.message);

// Close edit mode
setEditingId(null);
setEditTitle("");
setEditFile(undefined);

// Close opened analysis
setSelectedResumeId(null);
setAnalysisResult(null);

// Reload resumes (isAnalyzed becomes false)
await fetchResumes();
    } catch (error) {
      showError(
        getErrorMessage(error)
      );
    } finally {
      setUpdating(false);
    }
  };

  // ==========================================
  // Analyze resume
  // ==========================================

  const handleAnalyze = async (
    resumeId: string
  ) => {
    try {
      setAnalyzingId(resumeId);

      setAnalysisResult(null);

      // Stage 1
      setAnalysisProgress(10);

      setAnalysisStage(
        "Starting resume analysis..."
      );

      await new Promise((resolve) =>
        setTimeout(resolve, 400)
      );

      // Stage 2
      setAnalysisProgress(25);

      setAnalysisStage(
        "Reading your resume..."
      );

      await new Promise((resolve) =>
        setTimeout(resolve, 400)
      );

      // Stage 3
      setAnalysisProgress(40);

      setAnalysisStage(
        "Extracting resume information..."
      );

      await new Promise((resolve) =>
        setTimeout(resolve, 400)
      );

      // Stage 4
      setAnalysisProgress(60);

      setAnalysisStage(
        "Analyzing your skills and experience..."
      );

      // Actual backend request
      const response =
        await analyzeResume(resumeId);

      // Stage 5
      setAnalysisProgress(85);

      setAnalysisStage(
        "Generating recommendations..."
      );

      // Save API result into React state
      setAnalysisResult(
        response.data
      );

      await new Promise((resolve) =>
        setTimeout(resolve, 500)
      );

      // Complete
      setAnalysisProgress(100);

      setAnalysisStage(
        "Analysis complete!"
      );

      showSuccess(
        "Resume analyzed successfully."
      );
    } catch (error) {
      showError(
        getErrorMessage(error)
      );
    } finally {
      setTimeout(() => {
        setAnalyzingId(null);

        setAnalysisProgress(0);

        setAnalysisStage("");
      }, 800);
    }
  };


const handleViewAnalysis = async (
  resumeId: string
) => {
  try {
    setViewingId(resumeId);

    const response =
      await getResumeAnalysis(resumeId);

    setSelectedResumeId(resumeId);
    setAnalysisResult(response.data);
  } catch (error) {
    showError(getErrorMessage(error));
  } finally {
    setViewingId(null);
  }
};


const handleDownloadReport = async (
  resume: Resume
) => {
  try {
    setDownloadingId(resume.id);

    const blob =
      await downloadResumeReport(resume.id);

    const url =
      window.URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download = `${resume.title}-analysis.pdf`;

    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    showError(getErrorMessage(error));
  } finally {
    setDownloadingId(null);
  }
};

  // ==========================================
  // Fetch whenever refreshKey changes
  // ==========================================

  useEffect(() => {
    fetchResumes();
  }, [refreshKey]);


  const getScoreColor = (score: number) => {
  if (score >= 80) {
    return "text-green-600";
  }

  if (score >= 60) {
    return "text-amber-500";
  }

  return "text-red-500";
};

  // ==========================================
  // Loading state
  // ==========================================

  if (loading) {
    return (
      <Card className="w-full">
        <CardContent className="flex min-h-[200px] items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin" />
        </CardContent>
      </Card>
    );
  }

  // ==========================================
  // Empty state
  // ==========================================

  if (resumes.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>
            My Resumes
          </CardTitle>

          <CardDescription>
            Your uploaded resumes will
            appear here.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
            <FileText className="mb-4 h-10 w-10 text-muted-foreground" />

            <h3 className="text-lg font-semibold">
              No resumes yet
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Upload your first resume to
              start analyzing it.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // ==========================================
  // Resume list
  // ==========================================

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          My Resumes
        </CardTitle>

        <CardDescription>
          View and manage your uploaded
          resumes.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4">
          {resumes.map((resume) => {
            const isAnalyzing =
              analyzingId === resume.id;

            const isAnalysisVisible =
              analysisResult?.resumeId ===
              resume.id;

              const isDeleting = deletingId === resume.id;

            return (
              <div
                key={resume.id}
                className="rounded-lg border p-4"
              >
                {/* ================================= */}
                {/* Resume information + buttons */}
                {/* ================================= */}

<div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
  {/* Left */}
  <div className="flex items-center gap-4">
    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-100">
      <FileText className="h-7 w-7 text-violet-600" />
    </div>

    <div className="min-w-0">
      <h3 className="truncate text-lg font-semibold">
        {resume.title}
      </h3>

      <div className="mt-1">
        {resume.isAnalyzed ? (
          <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
            ✓ Analyzed
          </span>
        ) : (
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
            Not Analyzed
          </span>
        )}
      </div>

      <p className="mt-2 truncate text-sm text-muted-foreground">
        {resume.fileName}
      </p>

      <p className="text-xs text-muted-foreground">
        Uploaded{" "}
        {new Date(resume.createdAt).toLocaleDateString()}
      </p>
    </div>
  </div>

  {/* Right */}
  <div className="flex flex-wrap gap-2">
    <Button
      variant="outline"
      onClick={() =>
        window.open(resume.resumeUrl, "_blank")
      }
    >
      <ExternalLink className="mr-2 h-4 w-4" />
      View Resume
    </Button>

    {resume.isAnalyzed ? (
    <Button
  onClick={() =>
    handleViewAnalysis(resume.id)
  }
  disabled={viewingId === resume.id}
  className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700"
>
  {viewingId === resume.id ? (
    <>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Loading...
    </>
  ) : (
    <>
      <FileText className="mr-2 h-4 w-4" />
      View Analysis
    </>
  )}
</Button>
    ) : (
      <Button
        disabled={isDeleting || isAnalyzing}
        onClick={() =>
          handleAnalyze(resume.id)
        }
        className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Analyze
          </>
        )}
      </Button>
    )}

    <Button
      variant="outline"
      disabled={isDeleting || isAnalyzing}
      onClick={() =>
        handleEdit(resume)
      }
    >
      <Pencil className="mr-2 h-4 w-4" />
      Edit
    </Button>

 <Button
  variant="destructive"
  disabled={isDeleting || isAnalyzing}
  onClick={() => handleDelete(resume.id)}
>
  {isDeleting ? (
    <>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Deleting...
    </>
  ) : (
    <>
      <Trash2 className="mr-2 h-4 w-4" />
      Delete
    </>
  )}
</Button>
  </div>
</div>

                {/* ================================= */}
                {/* Analysis Progress */}
                {/* ================================= */}

                {isAnalyzing && (
  <div className="mt-5 rounded-xl border border-violet-200 bg-violet-50 p-5">
    <div className="mb-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-violet-600" />
        <span className="font-medium text-violet-700">
          {analysisStage}
        </span>
      </div>

      <span className="font-semibold text-violet-600">
        {analysisProgress}%
      </span>
    </div>

    <div className="h-2 overflow-hidden rounded-full bg-violet-100">
      <div
        className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 transition-all duration-500"
        style={{
          width: `${analysisProgress}%`,
        }}
      />
    </div>

    <p className="mt-3 text-sm text-violet-700">
      AI is evaluating your resume and preparing personalized insights.
    </p>
  </div>
)}

                {/* ================================= */}
                {/* Resume Analysis Result */}
                {/* ================================= */}

                {isAnalysisVisible && (
                  <div className="mt-6 space-y-4">
                    {/* Header */}

                    <div>
                      <h2 className="text-2xl font-bold">
                        Resume Analysis
                      </h2>

                      <p className="text-sm text-muted-foreground">
                        Here's what we found
                        from your resume.
                      </p>
                    </div>

                    {/* Score */}

                   <div className="rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-6 text-center">
  <p className="text-sm font-medium text-muted-foreground">
    ATS Resume Score
  </p>

  <h2
    className={`mt-3 text-6xl font-bold ${getScoreColor(
      analysisResult.resumeScore
    )}`}
  >
    {analysisResult.resumeScore}
    <span className="ml-1 text-2xl text-muted-foreground">
      /100
    </span>
  </h2>

  <p className="mt-2 text-sm text-muted-foreground">
    AI evaluated formatting, skills, projects, and overall resume quality.
  </p>



</div>



             <Button
  variant="outline"
  className="w-full  "
  disabled={
    downloadingId === selectedResumeId
  }
  onClick={() => {
    const resume = resumes.find(
      (r) => r.id === selectedResumeId
    );

    if (resume) {
      handleDownloadReport(resume);
    }
  }}
>
  {downloadingId === selectedResumeId ? (
    <>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Downloading...
    </>
  ) : (
    <>
      <Download className="mr-2 h-4 w-4" />
      Download Report
    </>
  )}
</Button>

                    {/* Profile */}

                    <div className="rounded-lg border p-5">
                      <h3 className="text-lg font-semibold">
                        Profile
                      </h3>

                      <p className="mt-2 text-sm text-muted-foreground">
                        {
                          analysisResult.profile
                        }
                      </p>
                    </div>

                    {/* Skills */}

                    <div className="rounded-lg border p-5">
                      <h3 className="text-lg font-semibold">
                        Skills Detected
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {analysisResult.skills.map(
                          (
                            skill,
                            index
                          ) => (
                            <span
                              key={`${skill}-${index}`}
                              className="rounded-full bg-muted px-3 py-1 text-sm"
                            >
                              {skill}
                            </span>
                          )
                        )}
                      </div>
                    </div>


                    
                   <Button
  variant="outline"
  className="w-full h-11"
  onClick={() =>
    setShowDetails(!showDetails)
  }
>
  {showDetails ? (
    <>
      <ChevronUp className="mr-2 h-4 w-4" />
      Hide Detailed Analysis
    </>
  ) : (
    <>
      <ChevronDown className="mr-2 h-4 w-4" />
      Show More Details
    </>
  )}
</Button>

                    {showDetails && (<>
                    {/* Strengths */}

                    <div className="rounded-lg border p-5">
                      <h3 className="text-lg font-semibold">
                        Strengths
                      </h3>

                      {analysisResult
                        .strengths
                        .length >
                      0 ? (
                        <ul className="mt-3 space-y-2">
                          {analysisResult.strengths.map(
                            (
                              strength,
                              index
                            ) => (
                              <li
                                key={`${strength}-${index}`}
                                className="text-sm"
                              >
                                ✓{" "}
                                {
                                  strength
                                }
                              </li>
                            )
                          )}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm text-muted-foreground">
                          No specific
                          strengths
                          detected.
                        </p>
                      )}
                    </div>

                    {/* Weaknesses */}

                    <div className="rounded-lg border p-5">
                      <h3 className="text-lg font-semibold">
                        Areas to Improve
                      </h3>

                      {analysisResult
                        .weaknesses
                        .length >
                      0 ? (
                        <ul className="mt-3 space-y-2">
                          {analysisResult.weaknesses.map(
                            (
                              weakness,
                              index
                            ) => (
                              <li
                                key={`${weakness}-${index}`}
                                className="text-sm"
                              >
                                •{" "}
                                {
                                  weakness
                                }
                              </li>
                            )
                          )}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm text-muted-foreground">
                          No major
                          weaknesses
                          detected.
                        </p>
                      )}
                    </div>

                    {/* Skill Gaps */}

                    <div className="rounded-lg border p-5">
                      <h3 className="text-lg font-semibold">
                        Skill Gaps
                      </h3>

                      {analysisResult
                        .skillGaps
                        .length >
                      0 ? (
                        <ul className="mt-3 space-y-2">
                          {analysisResult.skillGaps.map(
                            (
                              gap,
                              index
                            ) => (
                              <li
                                key={`${gap}-${index}`}
                                className="text-sm"
                              >
                                • {gap}
                              </li>
                            )
                          )}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm text-muted-foreground">
                          No major skill
                          gaps detected.
                        </p>
                      )}
                    </div>

                    {/* Recommended Skills */}

                    <div className="rounded-lg border p-5">
                      <h3 className="text-lg font-semibold">
                        Recommended Skills
                      </h3>

                      <p className="mt-1 text-sm text-muted-foreground">
                        Skills that could
                        strengthen your
                        current profile.
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {analysisResult.recommendedSkills.map(
                          (
                            skill,
                            index
                          ) => (
                            <span
                              key={`${skill}-${index}`}
                              className="rounded-full border px-3 py-1 text-sm"
                            >
                              {skill}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    {/* Career Paths */}

                    <div className="rounded-lg border p-5">
                      <h3 className="text-lg font-semibold">
                        Suggested Career Paths
                      </h3>

                      <ul className="mt-3 space-y-2">
                        {analysisResult.careerPaths.map(
                          (
                            career,
                            index
                          ) => (
                            <li
                              key={`${career}-${index}`}
                              className="text-sm"
                            >
                              • {career}
                            </li>
                          )
                        )}
                      </ul>
                    </div>



                    

                    {/* Suggestions */}

                    <div className="rounded-lg border p-5">
                      <h3 className="text-lg font-semibold">
                        Resume Suggestions
                      </h3>

                      <ul className="mt-3 space-y-2">
                        {analysisResult.suggestions.map(
                          (
                            suggestion,
                            index
                          ) => (
                            <li
                              key={`${suggestion}-${index}`}
                              className="text-sm"
                            >
                              •{" "}
                              {
                                suggestion
                              }
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                     </>
)}
                  </div>
                )}

                {/* ================================= */}
                {/* Edit Form */}
                {/* ================================= */}

             {editingId === resume.id && (
  <div className="mt-5 rounded-xl border bg-muted/20 p-6">
    <div className="mb-5 flex items-center gap-3">
      <div className="rounded-full bg-violet-100 p-2">
        <Pencil className="h-5 w-5 text-violet-600" />
      </div>

      <div>
        <h3 className="font-semibold">
          Update Resume
        </h3>
        <p className="text-sm text-muted-foreground">
          Replacing the PDF will require a fresh AI analysis.
        </p>
      </div>
    </div>

    <div className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Resume Title
        </label>

        <input
          type="text"
          value={editTitle}
          onChange={(e) =>
            setEditTitle(e.target.value)
          }
          className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Replace Resume PDF
        </label>

        <label className="flex h-14 cursor-pointer items-center justify-between rounded-lg border border-dashed bg-background px-4 transition hover:border-violet-400 hover:bg-violet-50">
          <div className="flex items-center gap-3">
            <Upload className="h-5 w-5 text-violet-600" />
            <span className="text-sm">
              {editFile
                ? editFile.name
                : "Choose PDF"}
            </span>
          </div>

          <span className="text-xs text-muted-foreground">
            PDF
          </span>

          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) =>
              setEditFile(
                e.target.files?.[0]
              )
            }
          />
        </label>
      </div>

      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={handleCancelEdit}
        >
          Cancel
        </Button>

        <Button
          onClick={handleUpdate}
          disabled={ isDeleting || updating}
          className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700"
        >
          {updating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Updating...
            </>
          ) : (
            "Update Resume"
          )}
        </Button>
      </div>
    </div>
  </div>
)}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default ResumeList;