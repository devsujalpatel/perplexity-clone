import cookieParser from "cookie-parser";
import express from "express";
import type { Request, Response, NextFunction } from "express";

export const app = express();

app.use(cookieParser());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Server is running!" });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Error handling request:", err);
  res.status(500).json({ error: "Internal Server Error" });
  next();
});
