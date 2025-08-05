import pg from "pg";
import {
    Store
} from "../data/Store.js";
import * as storeController from "../db/storeController.js"
const config = {
    host: 'localhost',
    // Do not hard code your username and password.
    // Consider using Node environment variables.
    user: 'postgres',
    password: '12345678',
    database: 'equipment_database',
    port: 5432
};
var client = null;
// init database
export function initDB() {
    client = new pg.Client(config);
    console.log("init");
    client.connect((err) => {
        if (err) throw err;
        else {
            console.log("Connect client");
        }
    });
}
//пишем функции CRUD для всех таблиц
//для таблицы Store
// добавить место хранения
export function addStore(store) {
    return storeController.addStore(store, client)
}
//удалить место хранения по id
export function deleteStoreById(storeId) {
     return storeController.deleteStoreById(store, client)
}
//удалить место хранения по name
export function deleteStoreByName(name) {
     return storeController.deleteStoreByName(name, client)
}
// Функция для обновления записи в таблице stores по ID
export function updateStoreById(storeId, updateData) {
   return storeController.updateStoreById(storeId, updateData, client)
}
// Функция для получения записи из таблицы stores по ID
export function getStoreById(storeId) {
   return storeController.getStoreById(storeId, client)
}
