import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const mongoUrl = process.env.MONGODB_URLL;

if (!mongoUrl) {
  throw new Error("MONGODB_URL is missing in .env.local");
}

const client = new MongoClient(mongoUrl);

const db = client.db("evints-menesment");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,

  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
  },

  socialProviders: {
    github: {
      clientId: process.env.GITHAB_ID as string,
      clientSecret: process.env.GITHAB_CLIENT_SECREET,
    },
  },
});