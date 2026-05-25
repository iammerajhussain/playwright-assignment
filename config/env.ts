import dotenv from "dotenv";

dotenv.config();

export const ENV = {
  BASE_URL: process.env.BASE_URL || "https://www.automationexercise.com/",
  API_URL: process.env.API_URL || "https://www.automationexercise.com/api/",
};
