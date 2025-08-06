// Добавить деталь
export function addDetail(detail, client) {
    return new Promise((resolve, reject) => {
        // Проверка обязательных полей
        if (!detail.group_id || !detail.store_id) {
            return reject(new Error('group_id и store_id обязательны'));
        }
        
        // Проверка массива quantity (должен быть ровно из 4 элементов)
        if (detail.quantity && detail.quantity.length !== 4) {
            return reject(new Error('Массив quantity должен содержать ровно 4 элемента'));
        }

        const values = [
            detail.article_number || null,
            detail.name || null,
            detail.status || 0,
            detail.quantity || [0, 0, 0, 0],
            detail.group_id,
            detail.store_id
        ];
        
        const query = `
            INSERT INTO details (article_number, name, status, quantity, group_id, store_id)
            VALUES ($1, $2, $3, $4, $5, $6)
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

// Удалить деталь по ID
export function deleteDetailById(detailId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM details
            WHERE id = $1
            RETURNING *;
        `;
        
        const values = [detailId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Деталь с ID ${detailId} не найдена`));
                } else {
                    resolve({
                        success: true,
                        message: `Деталь с ID ${detailId} успешно удалена`,
                        deletedDetail: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Удалить деталь по артикулу
export function deleteDetailByArticle(articleNumber, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM details
            WHERE article_number = $1
            RETURNING *;
        `;
        
        const values = [articleNumber];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Деталь с артикулом ${articleNumber} не найдена`));
                } else {
                    resolve({
                        success: true,
                        message: `Деталь с артикулом ${articleNumber} успешно удалена`,
                        deletedDetail: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Обновить деталь по ID
export function updateDetailById(detailId, updateData, client) {
    return new Promise((resolve, reject) => {
        const setClauses = [];
        const values = [];
        let paramIndex = 1;
        
        // Разрешенные для обновления поля
        const allowedFields = ['article_number', 'name', 'status', 'quantity', 'group_id', 'store_id'];
        
        for (const [key, value] of Object.entries(updateData)) {
            if (allowedFields.includes(key)) {
                // Проверка массива для quantity
                if (key === 'quantity' && value.length !== 4) {
                    return reject(new Error('Массив quantity должен содержать ровно 4 элемента'));
                }
                
                setClauses.push(`${key} = $${paramIndex}`);
                values.push(value);
                paramIndex++;
            }
        }
        
        if (setClauses.length === 0) {
            return reject(new Error('Нет данных для обновления'));
        }
        
        values.push(detailId);
        
        const query = `
            UPDATE details
            SET ${setClauses.join(', ')}
            WHERE id = $${paramIndex}
            RETURNING *;
        `;
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Деталь с ID ${detailId} не найдена`));
                } else {
                    resolve({
                        success: true,
                        message: `Деталь с ID ${detailId} успешно обновлена`,
                        updatedDetail: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить деталь по ID
export function getDetailById(detailId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, article_number, name, status, quantity, group_id, store_id, date
            FROM details
            WHERE id = $1;
        `;
        
        const values = [detailId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Деталь с ID ${detailId} не найдена`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить деталь по артикулу
export function getDetailByArticle(articleNumber, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, article_number, name, status, quantity, group_id, store_id, date
            FROM details
            WHERE article_number = $1;
        `;
        
        const values = [articleNumber];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Деталь с артикулом ${articleNumber} не найдена`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить все детали (с пагинацией)
export function getAllDetails(page = 1, limit = 10, client) {
    return new Promise((resolve, reject) => {
        const offset = (page - 1) * limit;
        const query = `
            SELECT id, article_number, name, status, quantity, group_id, store_id, date
            FROM details
            ORDER BY date DESC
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

// Получить детали по группе
export function getDetailsByGroup(groupId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, article_number, name, status, quantity, date
            FROM details
            WHERE group_id = $1
            ORDER BY name;
        `;
        
        const values = [groupId];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить детали по складу
export function getDetailsByStore(storeId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, article_number, name, status, quantity, group_id, date
            FROM details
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

// Поиск деталей по имени
export function searchDetailsByName(searchTerm, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, article_number, name, status, quantity, group_id, store_id
            FROM details
            WHERE name ILIKE $1
            LIMIT 50;
        `;
        
        const values = [`%${searchTerm}%`];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}