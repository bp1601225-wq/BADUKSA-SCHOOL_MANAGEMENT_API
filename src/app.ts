import express from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";

import { RegistrationRoutes } from "./routes/RegistrationRoutes";
import UserRoutes from "./routes/UserRoutes";

const app = express();
const port = 3000;

// Serve static files
app.use(express.static("src/public"));

app.use(express.json());

// Better Auth
app.all(
    `${process.env.BETTER_AUTH_BASE_PATH}/{*path}`,
    toNodeHandler(auth)
);

// Application routes
app.use(RegistrationRoutes);
app.use(UserRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.listen(port, () => {
    console.log("BADUKSA API listening on port 3000");
});