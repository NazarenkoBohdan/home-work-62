import express from "express";
import path from "path";

import usersRoutes from "./routes/users.routes.js";
import articlesRoutes from "./routes/articles.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static("public"));


app.set("views", path.join(process.cwd(), "views"));
app.set("view engine", "pug");


app.engine("ejs", require("ejs").__express);

app.use("/users", usersRoutes);
app.use("/articles", articlesRoutes);

export default app;
