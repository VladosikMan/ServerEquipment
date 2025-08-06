import express from "express";
import {
    Store
} from "./models/Store.js";
import { User } from "./models/User.js";
import  storeRoute from './routes/storeRoute.js'
import userStore from './routes/userRoute.js'

const app = express();
app.use(express.json()); // Для парсинга JSON
app.use('/api/store', storeRoute);
app.use('/api/user',  userStore);


app.get("/about", function(_, response) {

    response.send("<h1>О сайте</h1>");
});
app.get("/contact", function(_, response) {

    response.send("<h1>Контакты</h1>");
});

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