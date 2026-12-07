import dotenv from "dotenv";

dotenv.config();

const config = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  REFRESH_TOKEN_SECRET:
    process.env.REFRESH_TOKEN_SECRET ??
    process.env.REFRSH_TOKEN_SECRET ??
    process.env.REFRESH_ACCESS_TOKEN,
  ACCESS_TOKEN_SECRET:
    process.env.ACCESS_TOKEN_SECRET ?? process.env.ACCESS_TOKEN_SCREAT,
  REFRSH_TOKEN_SECRET:
    process.env.REFRSH_TOKEN_SECRET ?? process.env.REFRESH_TOKEN_SECRET,
  ACCESS_TOKEN_SCREAT:
    process.env.ACCESS_TOKEN_SCREAT ?? process.env.ACCESS_TOKEN_SECRET,
  REFRESH_ACCESS_TOKEN:
    process.env.REFRESH_ACCESS_TOKEN ??
    process.env.REFRESH_TOKEN_SECRET ??
    process.env.REFRSH_TOKEN_SECRET,
  ACCESS_TOKEN:
    process.env.ACCESS_TOKEN_SECRET ?? process.env.ACCESS_TOKEN_SCREAT,
};

export default config;
