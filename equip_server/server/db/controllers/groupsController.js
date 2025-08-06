// Добавить группу
export function addGroup(group, client) {
    return new Promise((resolve, reject) => {
        const values = [
            group.name,
            group.ancestor || null,  // Может быть null
            group.store_id,
            group.date || new Date().getTime()
        ];
        
        const query = `
            INSERT INTO groups (name, ancestor, store_id, date)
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

// Удалить группу по ID
export function deleteGroupById(groupId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM groups
            WHERE id = $1
            RETURNING *;
        `;
        
        const values = [groupId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Группа с ID ${groupId} не найдена`));
                } else {
                    resolve({
                        success: true,
                        message: `Группа с ID ${groupId} успешно удалена`,
                        deletedGroup: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Удалить группу по имени 
export function deleteGroupByName(name, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM groups
            WHERE name = $1 
            RETURNING *;
        `;
        
        const values = [name, storeId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Группа '${name}' не найдена`));
                } else {
                    resolve({
                        success: true,
                        message: `Группа '${name}' успешно удалена`,
                        deletedGroup: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Обновить группу по ID
export function updateGroupById(groupId, updateData, client) {
    return new Promise((resolve, reject) => {
        const setClauses = [];
        const values = [];
        let paramIndex = 1;
        
        // Разрешенные для обновления поля
        const allowedFields = ['name', 'ancestor', 'store_id'];
        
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
        
        values.push(groupId);
        
        const query = `
            UPDATE groups
            SET ${setClauses.join(', ')}
            WHERE id = $${paramIndex}
            RETURNING *;
        `;
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Группа с ID ${groupId} не найдена`));
                } else {
                    resolve({
                        success: true,
                        message: `Группа с ID ${groupId} успешно обновлена`,
                        updatedGroup: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить группу по ID
export function getGroupById(groupId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name, ancestor, store_id, date
            FROM groups
            WHERE id = $1;
        `;
        
        const values = [groupId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Группа с ID ${groupId} не найдена`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить группу по имени 
export function getGroupByName(name, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name, ancestor, store_id, date
            FROM groups
            WHERE name = $1;
        `;
        
        const values = [name, storeId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Группа '${name}' в магазине ${storeId} не найдена`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить все группы (с пагинацией)
export function getAllGroups(page = 1, limit = 10, client) {
    return new Promise((resolve, reject) => {
        const offset = (page - 1) * limit;
        const query = `
            SELECT id, name, ancestor, store_id, created_at
            FROM groups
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

// Получить дочерние группы
export function getChildGroups(parentId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name, store_id, created_at
            FROM groups
            WHERE ancestor = $1
            ORDER BY name;
        `;
        
        const values = [parentId];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить группы по store_id
export function getGroupsByStore(storeId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name, ancestor, created_at
            FROM groups
            WHERE store_id = $1
            ORDER BY name;
        `;
        
        const values = [storeId];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}