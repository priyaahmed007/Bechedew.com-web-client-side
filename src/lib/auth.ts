// client/src/lib/auth.ts
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI!);
const db = client.db(process.env.DB_NAME);

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  user: {
    modelName: "users",
    additionalFields: {
      // The only account field a visitor may choose
      accountType: { type: "string", required: false, input: true },
      // input: false means a request can never set these
      role: { type: "string", defaultValue: "user", input: false },
      sellerStatus: { type: "string", required: false, input: false },
      isBanned: { type: "boolean", defaultValue: false, input: false },
      isSuspended: { type: "boolean", defaultValue: false, input: false },
      businessName: { type: "string", required: false, input: true },
      businessDescription: { type: "string", required: false, input: true },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const { password, image, accountType, businessName, businessDescription } = ctx.body ?? {};
      if (accountType === "sell" && (!String(businessName ?? "").trim() || !String(businessDescription ?? "").trim())) {
        throw new APIError("BAD_REQUEST", { message: "Sellers must add a business name and description." });
      }
      if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(password ?? "")) {
        throw new APIError("BAD_REQUEST", {
          message: "Password needs 6 or more characters with an uppercase and a lowercase letter.",
        });
      }
      if (image !== undefined && image !== null && image !== "" && (typeof image !== "string" || !image.startsWith("https://"))) {
        throw new APIError("BAD_REQUEST", { message: "The profile image link must start with https://" });
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const isSeller = (user as { accountType?: string }).accountType === "sell";
          return {
            data: {
              ...user,
              role: isSeller ? "seller" : "user",
              ...(isSeller && { sellerStatus: "pending" }),
            },
          };
        },
      },
    },
    session: {
      create: {
        before: async (session) => {
          const user = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });
          if (user?.isBanned) {
            throw new APIError("FORBIDDEN", { message: "This account has been banned." });
          }
        },
      },
    },
  },
  plugins: [
    jwt({
      jwt: {
        expirationTime: "15m",
        definePayload: ({ user }) => ({ id: user.id, email: user.email, role: user.role }),
      },
    }),
  ],
});
