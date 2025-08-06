import express from "express";
import {
    Store
} from "./models/Store.js";
import { User } from "./models/User.js";
import  storeRoute from './routes/storeRoute.js'


const app = express();
app.use(express.json()); // Для парсинга JSON
app.use('/api/store', storeRoute)


app.get("/about", function(_, response) {

    response.send("<h1>О сайте</h1>");
});
app.get("/contact", function(_, response) {

    response.send("<h1>Контакты</h1>");
});

// app.get("/createStore", function(_, response) {

//     response.send("<h1>Контакты</h1>");
//     const newStore = new Store('Основной склад 11', 'QR-811A7F3B', 1, 'ул. Логистическая, 15');
//     db.addStore(newStore)
//         .then((data) => {
//             response.writeHead(200, {
//                 "Content-Type": "text/plain"
//             });
//             response.end(data);
//         })
//         .catch((err) => {
//             console.log(err);
//         });
// });

// app.get("/deleteStoreById", function(_, response) {

//     response.send("<h1>Удалялка</h1>");
//     const id = 1;
//    db.deleteStoreById(id)
//             .then((data) => {
//               response.writeHead(200, { "Content-Type": "application/json" });
//               response.end(data);
//             })
//             .catch((err) => {
//               console.log(err);
//             });
// });

// app.get("/deleteStoreByName", function(_, response) {

//     response.send("<h1>Удалялка</h1>");
//     const name = "Основной склад №1";
//    db.deleteStoreByName(name)
//             .then((data) => {
//               response.writeHead(200, { "Content-Type": "application/json" });
//               response.end(data);
//             })
//             .catch((err) => {
//               console.log(err);
//             });
// });

// app.get("/updateStore", function(_, response) {

//     response.send("<h1>Обновлялка</h1>");
//     const newStore = new Store('Основной склад №22', 'QR-8A7F113B', 1, 'ул. Логистическая, 15');
//     db.updateStoreById(4, newStore)
//         .then((data) => {
//             response.writeHead(200, {
//                 "Content-Type": "text/plain"
//             });
//             response.end(data);
//         })
//         .catch((err) => {
//             console.log(err);
//         });
// });


// app.get("/getStoreById", function(_, response) {

//     response.send("<h1>Получалка</h1>");
//     db.getStoreById(4)
//         .then((data) => {
//             console.log(data);
//             response.writeHead(200, {
//                 "Content-Type": "text/plain"
//             });
//             response.end(data);
//         })
//         .catch((err) => {
//             console.log(err);
//         });
// });



// // Создать пользователя
// app.get("/createUser", function(request, response) {
//     // Получаем параметры из query string
//     const user = new User("Пектрович", 1, 12414141)
  
//     // // Проверка обязательных полей
//     // if (!first_name || !last_name) {
//     //     return response.status(400).send("Имя и фамилия обязательны");
//     // }

 
//     db.addUser(user)
//         .then((user) => {
//             response.status(201).json({
//                 message: "Пользователь успешно создан",
//                 user
//             });
//         })
//         .catch((err) => {
//             console.error(err);
//             response.status(500).send("Ошибка при создании пользователя");
//         });
// });

// // Удалить пользователя по ID
// app.get("/deleteUserById", function(request, response) {
//     const userId = parseInt(request.query.id);
    
//     if (isNaN(userId)) {
//         return response.status(400).send("Некорректный ID пользователя");
//     }

//     db.deleteUserById(userId, client)
//         .then((result) => {
//             response.json({
//                 success: true,
//                 message: result.message,
//                 deletedUser: result.deletedUser
//             });
//         })
//         .catch((err) => {
//             console.error(err);
//             if (err.message.includes('не найден')) {
//                 response.status(404).send(err.message);
//             } else {
//                 response.status(500).send("Ошибка при удалении пользователя");
//             }
//         });
// });

// // Удалить пользователя по имени
// app.get("/deleteUserByName", function(request, response) {
//     const { first_name, last_name } = request.query;
    
//     if (!first_name || !last_name) {
//         return response.status(400).send("Имя и фамилия обязательны");
//     }

//     db.deleteUserByName(first_name, last_name, client)
//         .then((result) => {
//             response.json({
//                 success: true,
//                 message: result.message,
//                 deletedUser: result.deletedUser
//             });
//         })
//         .catch((err) => {
//             console.error(err);
//             if (err.message.includes('не найден')) {
//                 response.status(404).send(err.message);
//             } else {
//                 response.status(500).send("Ошибка при удалении пользователя");
//             }
//         });
// });

// // Обновить пользователя по ID
// app.get("/updateUserById", function(request, response) {
//     const userId = parseInt(request.query.id);
//     const updateData = {
//         first_name: request.query.first_name,
//         last_name: request.query.last_name,
//         role: request.query.role
//     };
    
//     if (isNaN(userId)) {
//         return response.status(400).send("Некорректный ID пользователя");
//     }
    
//     // Фильтрация пустых значений
//     Object.keys(updateData).forEach(key => {
//         if (updateData[key] === undefined) delete updateData[key];
//     });

//     db.updateUserById(userId, updateData, client)
//         .then((result) => {
//             response.json({
//                 success: true,
//                 message: result.message,
//                 updatedUser: result.updatedUser
//             });
//         })
//         .catch((err) => {
//             console.error(err);
//             if (err.message.includes('не найден')) {
//                 response.status(404).send(err.message);
//             } else {
//                 response.status(500).send("Ошибка при обновлении пользователя");
//             }
//         });
// });

// // Получить пользователя по ID
// app.get("/getUserById", function(request, response) {
//     const userId = parseInt(request.query.id);
    
//     if (isNaN(userId)) {
//         return response.status(400).send("Некорректный ID пользователя");
//     }

//     db.getUserById(userId, client)
//         .then((user) => {
//             response.json(user);
//         })
//         .catch((err) => {
//             console.error(err);
//             if (err.message.includes('не найден')) {
//                 response.status(404).send(err.message);
//             } else {
//                 response.status(500).send("Ошибка при получении пользователя");
//             }
//         });
// });

// // Получить пользователя по имени
// app.get("/getUserByName", function(request, response) {
//     const { first_name, last_name } = request.query;
    
//     if (!first_name || !last_name) {
//         return response.status(400).send("Имя и фамилия обязательны");
//     }

//     db.getUserByName(first_name, last_name, client)
//         .then((user) => {
//             response.json(user);
//         })
//         .catch((err) => {
//             console.error(err);
//             if (err.message.includes('не найден')) {
//                 response.status(404).send(err.message);
//             } else {
//                 response.status(500).send("Ошибка при получении пользователя");
//             }
//         });
// });

// // Получить всех пользователей
// app.get("/getAllUsers", function(request, response) {
//     const page = parseInt(request.query.page) || 1;
//     const limit = parseInt(request.query.limit) || 10;

//     db.getAllUsers(page, limit, client)
//         .then((users) => {
//             response.json(users);
//         })
//         .catch((err) => {
//             console.error(err);
//             response.status(500).send("Ошибка при получении списка пользователей");
//         });
// });

app.listen(8080);