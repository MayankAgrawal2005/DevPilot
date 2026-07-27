import crypto from "crypto";

/**
 * Generates a secure random token for email verification
 */
export const generateVerificationToken = (): string => {
    return crypto.randomBytes(32).toString("hex");
};

/**
 * Hashes a token using SHA-256
 */
export const hashToken = (token: string): string => {
    return crypto.createHash("sha256").update(token).digest("hex");
};