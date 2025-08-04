import pg from "pg";
import {
    Store
} from "./data/Store.js";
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
    return new Promise((resolve, reject) => {
        // 0 - всё норм
        // -6 - ошибка
        const values = [
            store.name,
            store.qr,
            store.type,
            store.address
        ];
        const query = `
          INSERT INTO stores (name, qr, type, address)
          VALUES ($1, $2, $3, $4)
          RETURNING *;
        `;
        client.query(query, values)
            .then(result => {
                resolve(result.rows[0]);
            })
            .catch(err => {
                reject(err);
            });

    });
}

//удалить место хранения по id

export function deleteStoreById(storeId) {
    return new Promise((resolve, reject) => {
        const query = `
          DELETE FROM stores
          WHERE id = $1
          RETURNING *;
        `;
        const values = [storeId];
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Склад с ID ${storeId} не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Склад с ID ${storeId} успешно удален`,
                        deletedStore: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

//удалить место хранения по name

export function deleteStoreByName(name) {
    return new Promise((resolve, reject) => {
        const query = `
          DELETE FROM stores
          WHERE name = $1
          RETURNING *;
        `;
        const values = [name];
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Склад с name ${name} не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Склад с ID ${name} успешно удален`,
                        deletedStore: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}


// Функция для обновления записи в таблице stores по ID
export function updateStoreById(storeId, updateData) {
    return new Promise((resolve, reject) => {
        const setClauses = [];
        const values = [];
        let paramIndex = 1;

        // Добавляем обновляемые поля
        for (const [key, value] of Object.entries(updateData)) {
            // Исключаем id из обновляемых полей
            if (key !== 'id') {
                setClauses.push(`${key} = $${paramIndex}`);
                values.push(value);
                paramIndex++;
            }
        }

        // Если нечего обновлять
        if (setClauses.length === 0) {
            client.release();
            return reject(new Error('Нет данных для обновления'));
        }

        // Добавляем ID в конец параметров
        values.push(storeId);

        const query = `
          UPDATE stores
          SET ${setClauses.join(', ')}
          WHERE id = $${paramIndex}
          RETURNING *;
        `;

        client.query(query, values)
            .then(result => {
                client.release();

                if (result.rowCount === 0) {
                    reject(new Error(`Склад с ID ${storeId} не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Склад с ID ${storeId} успешно обновлен`,
                        updatedStore: result.rows[0]
                    });
                }
            })
    });
}

// Функция для получения записи из таблицы stores по ID
export function getStoreById(storeId) {
  return new Promise((resolve, reject) => {
    const query = `
          SELECT id, name, qr, type, address
          FROM stores
          WHERE id = $1;
        `;
        
    const values = [storeId];
    client.query(query, values)
      .then(result => {
      if (result.rowCount === 0) {
          reject(new Error(`Склад с ID ${storeId} не найден`));
        } else {
           resolve(result.rows[0]);
        }
      })
      .catch(err => {
        reject(err);
      });
  });
}
