"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { showSuccess, showError } from "@/lib/toast";
import { getErrorMessage } from "@/lib/error";
import {
  CheckCircle2,
  Loader2,
  XCircle,
} from "lucide-react";

import { verifyEmail } from "@/services/auth.service";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

const VerifyEmailCard = () => {
  const searchParams = useSearchParams();

  const token = searchParams.get("token");

  const [loading, setLoading] = useState(true);

  const [success, setSuccess] = useState(false);

  const [message, setMessage] = useState(
    "Verifying your email..."
  );

useEffect(() => {
  const verifyUserEmail = async () => {
    if (!token) {
      setLoading(false);
      setSuccess(false);

      const errorMessage = "Verification token is missing.";

      setMessage(errorMessage);
      showError(errorMessage);

      return;
    }

    try {
      const response = await verifyEmail(token);

      setSuccess(true);
      setMessage(response.message);

      
    } catch (error) {
      const errorMessage = getErrorMessage(error);

      setSuccess(false);
      setMessage(errorMessage);

      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  verifyUserEmail();
}, [token]);

  return (
    <Card className="w-full max-w-md rounded-3xl border border-slate-200 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold">
          Email Verification
        </CardTitle>

        <CardDescription>
          Verify your account to continue.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 text-center">
        {loading ? (
          <>
            <Loader2 className="mx-auto h-14 w-14 animate-spin text-blue-600" />

            <div>
              <h3 className="text-xl font-semibold">
                Verifying...
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Please wait while we verify your email.
              </p>
            </div>
          </>
        ) : success ? (
          <>
            <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" />

            <div>
              <h3 className="text-2xl font-bold text-green-600">
                Email Verified
              </h3>

              <p className="mt-2 text-slate-600 dark:text-slate-300">
                {message}
              </p>
            </div>

            <Link href="/login">
              <Button className="mt-2 w-full">
                Continue to Login
              </Button>
            </Link>
          </>
        ) : (
          <>
            <XCircle className="mx-auto h-16 w-16 text-red-600" />

            <div>
              <h3 className="text-2xl font-bold text-red-600">
                Verification Failed
              </h3>

              <p className="mt-2 text-slate-600 dark:text-slate-300">
                {message}
              </p>
            </div>

            <Link href="/signup">
              <Button variant="outline" className="mt-2 w-full">
                Back to Signup
              </Button>
            </Link>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default VerifyEmailCard;