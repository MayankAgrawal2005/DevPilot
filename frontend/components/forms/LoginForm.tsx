"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Eye, EyeOff, Loader2 } from "lucide-react";

import { login } from "@/services/auth.service";
import type { LoginData } from "@/services/auth.service";
import { showError, showSuccess } from "@/lib/toast";
import { getErrorMessage } from "@/lib/error";
import { Button } from "@/components/ui/button";
import { saveTokens } from "@/lib/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface FormErrors {
  email?: string;
  password?: string;
}

const LoginForm = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };

  const validate = () => {
    const newErrors: FormErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (!validate()) return;

  setLoading(true);

  try {
    const response = await login(formData);

    // Store tokens (temporary)
  saveTokens(
  response.data.accessToken,
  response.data.refreshToken
);

    // Clear previous validation errors
    setErrors({});

    // Success Toast
    showSuccess(response.message);

    // Small delay so user can see the toast
    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  } catch (error) {
    // Error Toast

    showError(getErrorMessage(error));

    // Clear only password field
    setFormData((prev) => ({
      ...prev,
      password: "",
    }));
  } finally {
    setLoading(false);
  }
};


    return (
    <Card className="w-full max-w-md rounded-3xl border border-slate-200 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
      <CardHeader className="space-y-2 text-center">
        <CardTitle className="text-3xl font-bold">
          Welcome Back
        </CardTitle>

        <CardDescription>
          Sign in to continue to DevPilot.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Email */}

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                px-4
                py-3
                outline-none
                transition
                focus:border-blue-600
                dark:border-zinc-700
                dark:bg-zinc-950
              "
            />

            {errors.email && (
              <p className="text-sm text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">
                Password
              </label>

              <Link
                href="/forgot-password"
                className="
                  text-sm
                  font-medium
                  text-blue-600
                  hover:underline
                "
              >
                Forgot Password?
              </Link>
            </div>

            <div className="relative">
              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-300
                  bg-white
                  px-4
                  py-3
                  pr-12
                  outline-none
                  transition
                  focus:border-blue-600
                  dark:border-zinc-700
                  dark:bg-zinc-950
                "
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                "
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="text-sm text-red-500">
                {errors.password}
              </p>
            )}
          </div>

          {/* Login Button */}

          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl py-6"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              "Login"
            )}
          </Button>

          {/* Bottom Link */}

          <p className="text-center text-sm text-slate-600 dark:text-slate-300">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-blue-600 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default LoginForm;