import pg from "pg";
import { Store } from "../models/Store.js";
import * as storeController from "./controllers/storeController.js";
import * as userController from "./controllers/userController.js";
import * as groupsController from "./controllers/groupsController.js";
import * as journalController from "./controllers/journalController.js";
import * as detailsController from "./controllers/detailsController.js";
import * as tagsController from "./controllers/tagsController.js";

const config = {
  host: "localhost",
  // Do not hard code your username and password.
  // Consider using Node environment variables.
  user: "postgres",
  password: "12345678",
  database: "equipment_database",
  port: 5432,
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

export function getAllStore() {
  return storeController.getAllStore(client);
}

//для таблицы User
// добавить место хранения
export function addUser(store) {
  return userController.addUser(store, client);
}
//удалить место хранения по id
export function deleteUserById(userId) {
  return userController.deleteUserById(userId, client);
}
//удалить место хранения по name
export function deleteUserByName(name) {
  return userController.deleteUserByName(name, client);
}
// Функция для обновления записи в таблице  по ID
export function updateUserById(userId, updateData) {
  return userController.updateUserById(userId, updateData, client);
}
// Функция для получения записи из таблицы  по ID
export function getUserById(userId) {
  return userController.getUserById(userId, client);
}

//функция для получения всех записей из таблицы
export function getAllUsers() {
  return userController.getAllUsers(client);
}

//для таблицы Group
// добавить место хранения
export function addGroup(group) {
  return groupsController.addGroup(group, client);
}
//удалить место хранения по id
export function deleteGroupById(groupId) {
  return groupsController.deleteGroupById(groupId, client);
}
//удалить место хранения по name
export function deleteGroupByName(name) {
  return groupsController.deleteGroupByName(name, client);
}
// Функция для обновления записи в таблице  по ID
export function updateGroupById(groupId, updateData) {
  return groupsController.updateGroupById(groupId, updateData, client);
}
// Функция для получения записи из таблицы  по ID
export function getGroupById(groupId) {
  return groupsController.getGroupById(groupId, client);
}

//функция для получения всех записей из таблицы
export function getAllGroups() {
  return groupsController.getAllGroups(client);
}

initDB();
