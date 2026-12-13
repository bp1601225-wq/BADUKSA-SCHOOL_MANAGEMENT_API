import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";

import { RegistrationRoutes } from "./routes/RegistrationRoutes";
import UserRoutes from "./routes/UserRoutes";
import { SchoolClassesRoutes } from "./routes/SchoolClassesRoutes";
import AdmissionRoutes from "./routes/AdmissionRoutes";
import { StudentRoutes } from "./routes/StudentsRoutes";

const app = express();
const port = 3000;

// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Serve static files
app.use(express.static("src/public"));
app.use("/uploads", express.static("uploads"));

app.use(express.json());

// Better Auth
app.all(
  `${process.env.BETTER_AUTH_BASE_PATH}/{*path}`,
  toNodeHandler(auth)
);

// Application routes
app.use(RegistrationRoutes);
app.use(UserRoutes);
app.use(SchoolClassesRoutes);
app.use(AdmissionRoutes);
app.use(StudentRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log("BADUKSA API listening on port 3000");
});