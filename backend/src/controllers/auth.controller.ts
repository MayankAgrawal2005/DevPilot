import { Request, Response } from "express";
import { registerSchema } from "../validations/auth.validation";
import { registerUser } from "../services/auth.service";
import { verifyEmail } from "../services/auth.service";
import { loginSchema } from "../validations/auth.validation";
import { loginUser } from "../services/auth.service";
import { getCurrentUser } from "../services/auth.service";
export const register = async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validatedData = registerSchema.parse(req.body);

    // Call service
    await registerUser(validatedData);

    // Send response
    return res.status(201).json({
      success: true,
      message: "Registration successful! Please check your email to verify your account.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

export const verifyEmailController = async (
  req: Request,
  res: Response
) => {
  try {
    const token = req.query.token as string;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Verification token is required.",
      });
    }

    const result = await verifyEmail(token);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    const err = error as Error;

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};



export const loginController = async (
  req: Request,
  res: Response
) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const result = await loginUser(validatedData);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: result,
    });
  } catch (error) {
    const err = error as Error;

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};


export const meController = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.user as {
      userId: string;
    };

    const user = await getCurrentUser(userId);

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    const err = error as Error;

    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};