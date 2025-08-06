// Добавить пользователя
export function addUser(user, client) {
    return new Promise((resolve, reject) => {
        const values = [
            user.name,
            user.role,
            user.date || 'user'  // Значение по умолчанию
        ];
        
        const query = `
            INSERT INTO users (name, role, date)
            VALUES ($1, $2, $3)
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

// Удалить пользователя по ID
export function deleteUserById(userId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM users
            WHERE id = $1
            RETURNING *;
        `;
        
        const values = [userId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Пользователь с ID ${userId} не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Пользователь с ID ${userId} успешно удален`,
                        deletedUser: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Удалить пользователя по имени и фамилии
export function deleteUserByName(name, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM users
            WHERE name = $1
            RETURNING *;
        `;
        
        const values = [name];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Пользователь ${name} не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Пользователь ${name} ${lastName} успешно удален`,
                        deletedUser: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Обновить пользователя по ID
export function updateUserById(userId, updateData, client) {
    return new Promise((resolve, reject) => {
        const setClauses = [];
        const values = [];
        let paramIndex = 1;
        
        // Разрешенные для обновления поля
        const allowedFields = ['name', 'role', 'date'];
        
        for (const [key, value] of Object.entries(updateData)) {
            if (allowedFields.includes(key)) {
                setClauses.push(`${key} = $${paramIndex}`);
                values.push(value);
                paramIndex++;
            }
        }
        
        if (setClauses.length === 0) {
            return reject(new Error('Нет данных для обновления'));
        }
        
        values.push(userId);
        
        const query = `
            UPDATE users
            SET ${setClauses.join(', ')}
            WHERE id = $${paramIndex}
            RETURNING *;
        `;
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Пользователь с ID ${userId} не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Пользователь с ID ${userId} успешно обновлен`,
                        updatedUser: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить пользователя по ID
export function getUserById(userId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name, role, date
            FROM users
            WHERE id = $1;
        `;
        
        const values = [userId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Пользователь с ID ${userId} не найден`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить пользователя по имени и фамилии
export function getUserByName(firstName, lastName, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name, role, date
            FROM users
            WHERE name = $1;
        `;
        
        const values = [firstName, lastName];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Пользователь ${firstName} ${lastName} не найден`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить всех пользователей (с пагинацией)
export function getAllUsers(page = 1, limit = 10, client) {
    return new Promise((resolve, reject) => {
        const offset = (page - 1) * limit;
        const query = `
            SELECT id, name, role, date
            FROM users
            ORDER BY created_at DESC
            LIMIT $1 OFFSET $2;
        `;
        
        const values = [limit, offset];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}