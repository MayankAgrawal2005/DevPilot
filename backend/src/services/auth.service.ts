import bcrypt from "bcrypt";
import { createUser, findUserByEmail } from "../repositories/auth.repository";
import { RegisterInput } from "../validations/auth.validation";
import { LoginInput } from "../validations/auth.validation";
import crypto from "crypto";
import { generateVerificationToken, hashToken } from "../utils/token";
import { createEmailVerificationToken } from "../repositories/emailVerification.repository";
import { sendVerificationEmail } from "./email.service";
import {findVerificationToken, markVerificationTokenAsUsed,} from "../repositories/emailVerification.repository";
import { verifyUserEmail,createRefreshToken } from "../repositories/auth.repository";
import {generateAccessToken,generateRefreshToken,} from "../utils/jwt";
import { findUserById } from "../repositories/auth.repository";


export const registerUser = async (data: RegisterInput) => {
    const { name, email, password } = data;

    // Check if user already exists
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        throw new Error("Email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await createUser(name, email, hashedPassword);

    // Generate verification token
    // const verificationToken = generateVerificationToken();

    // // Hash verification token
    // const tokenHash = crypto
    //   .createHash("sha256")
    //   .update(verificationToken)
    //   .digest("hex");

    const verificationToken = generateVerificationToken();

    const tokenHash = hashToken(verificationToken);

    // Token expires in 1 hour
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    // Save token in database
    await createEmailVerificationToken(
        user.id,
        tokenHash,
        expiresAt
    );

    await sendVerificationEmail(
        user.email,
        user.name,
        verificationToken
    );


    return user;
};


export const verifyEmail = async (token: string) => {
  // Step 1
  const tokenHash = hashToken(token);

  // Step 2
  const verificationToken = await findVerificationToken(tokenHash);

  // Step 3
  if (!verificationToken) {
    throw new Error("Invalid verification link.");
  }

  // Step 4
  if (verificationToken.usedAt) {
    throw new Error("Email is already verified.");
  }

  // Step 5
  if (verificationToken.expiresAt < new Date()) {
    throw new Error("Verification link has expired.");
  }

  // Step 6
  await verifyUserEmail(verificationToken.userId);

  // Step 7
  await markVerificationTokenAsUsed(verificationToken.id);

  // Step 8
  return {
    message: "Email verified successfully.",
  };
};



export const loginUser = async (data: LoginInput) => {
  const { email, password } = data;

  // Step 1: Find user
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  // Step 2: Check email verification
  if (!user.isEmailVerified) {
    throw new Error("Please verify your email before logging in.");
  }

  // Step 3: Compare password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Invalid email or password.");
  }

  // Step 4 (temporary)
const accessToken = generateAccessToken(
  user.id,
  user.email,
  user.role
);

const refreshToken = generateRefreshToken(user.id);

const refreshTokenHash = hashToken(refreshToken);

await createRefreshToken(
  user.id,
  refreshTokenHash,
  new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
);

return {
  accessToken,
  refreshToken,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
};  
};



export const getCurrentUser = async (userId: string) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new Error("User not found.");
  }

  return user;
};