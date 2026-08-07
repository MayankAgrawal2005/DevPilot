"use client";

import { useState } from "react";
import { Loader2, Upload } from "lucide-react";

import { uploadResume } from "@/services/resume.service";
import { showSuccess, showError } from "@/lib/toast";
import { getErrorMessage } from "@/lib/error";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ResumeUpload = () => {
  const [title, setTitle] = useState("");

  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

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

      const fileInput = document.getElementById(
        "resume"
      ) as HTMLInputElement;

      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      showError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Upload Resume</CardTitle>

        <CardDescription>
          Upload your resume to get AI-powered
          analysis.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="space-y-2">
            <Label htmlFor="title">
              Resume Title
            </Label>

            <Input
              id="title"
              type="text"
              placeholder="Frontend Developer Resume"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="resume">
              Resume (PDF)
            </Label>

            <Input
              id="resume"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
            />

            {file && (
              <p className="text-muted-foreground text-sm">
                Selected File: {file.name}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={loading}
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
  );
};

export default ResumeUpload;