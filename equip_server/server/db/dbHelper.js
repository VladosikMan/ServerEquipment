import pg from "pg";
import {Store} from "../models/Store.js";
import * as storeController from "./controllers/storeController.js"
import * as userController from "./controllers/userController.js"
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
function initDB() {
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
    return storeController.addStore(store, client);
}
//удалить место хранения по id
export function deleteStoreById(storeId) {
     return storeController.deleteStoreById(storeId, client);
}
//удалить место хранения по name
export function deleteStoreByName(name) {
     return storeController.deleteStoreByName(name, client);
}
// Функция для обновления записи в таблице stores по ID
export function updateStoreById(storeId, updateData) {
   return storeController.updateStoreById(storeId, updateData, client);
}
// Функция для получения записи из таблицы stores по ID
export function getStoreById(storeId) {
   return storeController.getStoreById(storeId, client);
}

export function getAllStore(){
    return storeController.getAllStore(client);
}

//для таблицы User
// добавить место хранения
export function addUser(store) {
    return userController.addUser(store, client)
}
//удалить место хранения по id
export function deleteUserById(storeId) {
     return userController.deleteUserById(store, client)
}
//удалить место хранения по name
export function deleteUserByName(name) {
     return userController.deleteUserByName(name, client)
}
// Функция для обновления записи в таблице  по ID
export function updateUserById(storeId, updateData) {
   return userController.updateUserById(storeId, updateData, client)
}
// Функция для получения записи из таблицы  по ID
export function getUserById(storeId) {
   return userController.getStoreById(storeId, client)
}

//функция для получения всех записей из таблицы
export function getAllUsers() {
   return userController.getAllUsers(client)
}

initDB()