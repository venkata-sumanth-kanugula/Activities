import { PrismaClient } from "@prisma/client";

const prismaClientSingleton = () => {
    return new PrismaClient();
}

// declare const globalThis: {
//     prisma: ReturnType<typeof prismaClientSingleton>;
//     prismaGlobal: ReturnType<typeof prismaClientSingleton> | undefined;
// } & typeof global;

// const prismaClient = globalThis.prismaGlobal ?? prismaClientSingleton();
// export default prismaClient;

// if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prismaClient;

const prismaClient = prismaClientSingleton();
export default prismaClient;