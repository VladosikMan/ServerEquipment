import express from "express";
import * as db from "../server/db/dbHelper.js";
import {
    Store
} from "./data/Store.js";


const app = express();

db.initDB();

app.get("/", function(_, response) {

    response.send("<h1>Главная страница</h1>");
});
app.get("/about", function(_, response) {

    response.send("<h1>О сайте</h1>");
});
app.get("/contact", function(_, response) {

    response.send("<h1>Контакты</h1>");
});

app.get("/test", function(_, response) {

    response.send("<h1>Контакты</h1>");
    const newStore = new Store('Основной склад 11', 'QR-811A7F3B', 1, 'ул. Логистическая, 15');
    db.addStore(newStore)
        .then((data) => {
            response.writeHead(200, {
                "Content-Type": "text/plain"
            });
            response.end(data);
        })
        .catch((err) => {
            console.log(err);
        });
});

app.get("/testDeleteId", function(_, response) {

    response.send("<h1>Удалялка</h1>");
    const id = 1;
   db.deleteStoreById(id)
            .then((data) => {
              response.writeHead(200, { "Content-Type": "application/json" });
              response.end(data);
            })
            .catch((err) => {
              console.log(err);
            });
});

app.get("/testDeleteName", function(_, response) {

    response.send("<h1>Удалялка</h1>");
    const name = "Основной склад №1";
   db.deleteStoreByName(name)
            .then((data) => {
              response.writeHead(200, { "Content-Type": "application/json" });
              response.end(data);
            })
            .catch((err) => {
              console.log(err);
            });
});

app.get("/updateStore", function(_, response) {

    response.send("<h1>Обновлялка</h1>");
    const newStore = new Store('Основной склад №22', 'QR-8A7F113B', 1, 'ул. Логистическая, 15');
    db.updateStoreById(4, newStore)
        .then((data) => {
            response.writeHead(200, {
                "Content-Type": "text/plain"
            });
            response.end(data);
        })
        .catch((err) => {
            console.log(err);
        });
});


app.get("/getStore", function(_, response) {

    response.send("<h1>Получалка</h1>");
    db.getStoreById(4)
        .then((data) => {
            console.log(data);
            response.writeHead(200, {
                "Content-Type": "text/plain"
            });
            response.end(data);
        })
        .catch((err) => {
            console.log(err);
        });
});

app.listen(8080);