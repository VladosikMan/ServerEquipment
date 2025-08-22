import pg from "pg";
import { Store } from "../models/Store.js";
import * as storeController from "./controllers/storeController.js";
import * as userController from "./controllers/userController.js";
import * as groupsController from "./controllers/groupsController.js";
import * as journalsController from "./controllers/journalController.js";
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

// для таблицы Detail
// добавить деталь
export function addDetail(detail) {
  return detailsController.addDetail(detail, client);
}

//удалить деталь по id
export function deleteDetailById(detailId) {
  return detailsController.deleteDetailById(detailId, client);
}

//удалить деталь по name
export function deleteDetailByArticle(name) {
  return detailsController.deleteDetailByArticle(name, client);
}

// Функция для обновления записи в таблице по ID
export function updateDetailById(detailId, updateData) {
  return detailsController.updateDetailById(detailId, updateData, client);
}

// Функция для получения записи из таблицы по ID
export function getDetailById(detailId) {
  return detailsController.getDetailById(detailId, client);
}

//функция для получения всех записей из таблицы
export function getAllDetails() {
  return detailsController.getAllDetails(client);
}

//функция для получения количества всех записей из таблицы
export function getLenghtDetails() {
  return detailsController.getLenghtDetails(client);
}



// Для таблицы Journal
// Добавить запись в журнал
export function addJournal(journal) {
  return journalsController.addJournal(journal, client);
}

// Удалить запись из журнала по id
export function deleteJournalById(journalId) {
  return journalsController.deleteJournalById(journalId, client);
}

// Обновить запись в журнале по ID
export function updateJournalById(journalId, updateData) {
  return journalsController.updateJournalById(journalId, updateData, client);
}

// Получить запись из журнала по ID
export function getJournalById(journalId) {
  return journalsController.getJournalById(journalId, client);
}

// Получить все записи журнала
export function getAllJournals() {
  return journalsController.getAllJournals(client);
}

// Для таблицы Tag
// Добавить тег
export function addTag(tag) {
  return tagsController.addTag(tag, client);
}

// Удалить тег по id
export function deleteTagById(tagId) {
  return tagsController.deleteTagById(tagId, client);
}

// Удалить тег по name
export function deleteTagByName(name) {
  return tagsController.deleteTagByName(name, client);
}

// Обновить тег по ID
export function updateTagById(tagId, updateData) {
  return tagsController.updateTagById(tagId, updateData, client);
}

// Получить тег по ID
export function getTagById(tagId) {
  return tagsController.getTagById(tagId, client);
}

// Получить все теги
export function getAllTags() {
  return tagsController.getAllTags(client);
}

// Получить теги по ID детали
export function getDetailsByTagName(detailId) {
  return tagsController.getDetailsByTagName(detailId, client);
}
initDB();
