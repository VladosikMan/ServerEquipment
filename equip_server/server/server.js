import express from "express";

import storeRoute from "./routes/storeRouter.js";
import userStore from "./routes/userRouter.js";
import groupRouter from "./routes/groupRouter.js";
import detailRouter from "./routes/detailRouter.js";
import journalRouter from "./routes/journalRouter.js";
import tagRouter from './routes/tagRouter.js';
const app = express();
app.use(express.json()); // Для парсинга JSON
app.use("/api/store", storeRoute);
app.use("/api/user", userStore);
app.use("/api/groups", groupRouter);
app.use("/api/details", detailRouter);
app.use("/api/journal", journalRouter);
app.use('/api/tag', tagRouter);


app.get("/ping", function (_, response) {
  response.statusMessage = "Success Ping";
  response.status(200).end();
  
});

app.get("/about", function (_, response) {
  response.send("<h1>О сайте</h1>");
});
app.get("/contact", function (_, response) {
  response.send("<h1>Контакты</h1>");
});

app.listen(8080);
