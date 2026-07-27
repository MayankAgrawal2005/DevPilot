import prisma from "../lib/prisma";

export const createEmailVerificationToken = async (
    userId: string,
    tokenHash: string,
    expiresAt: Date
) => {
    return await prisma.emailVerificationToken.create({
        data: {
            userId,
            tokenHash,
            expiresAt,
        },
    });
};



export const findVerificationToken = async (tokenHash: string) => {
    return await prisma.emailVerificationToken.findUnique({
        where: {
            tokenHash,
        },
    });
};


export const markVerificationTokenAsUsed = async (tokenId: string) => {
    return await prisma.emailVerificationToken.update({
        where: {
            id: tokenId,
        },
        data: {
            usedAt: new Date(),
        },
    });
};