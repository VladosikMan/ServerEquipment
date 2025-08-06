// Добавить тег
export function addTag(tag, client) {
    return new Promise((resolve, reject) => {
        if (!tag.name) {
            return reject(new Error('Название тега обязательно'));
        }

        const values = [
            tag.name
        ];
        
        const query = `
            INSERT INTO tags (name)
            VALUES ($1)
            RETURNING *;
        `;
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows[0]);
            })
            .catch(err => {
                // Обработка ошибки уникальности
                if (err.code === '23505') { // unique_violation
                    reject(new Error(`Тег '${tag.name}' уже существует`));
                } else {
                    reject(err);
                }
            });
    });
}

// Удалить тег по ID
export function deleteTagById(tagId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM tags
            WHERE id = $1
            RETURNING *;
        `;
        
        const values = [tagId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Тег с ID ${tagId} не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Тег с ID ${tagId} успешно удален`,
                        deletedTag: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Удалить тег по имени
export function deleteTagByName(tagName, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM tags
            WHERE name = $1
            RETURNING *;
        `;
        
        const values = [tagName];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Тег '${tagName}' не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Тег '${tagName}' успешно удален`,
                        deletedTag: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Обновить тег по ID
export function updateTagById(tagId, updateData, client) {
    return new Promise((resolve, reject) => {
        const setClauses = [];
        const values = [];
        let paramIndex = 1;
        
        // Разрешенные для обновления поля
        const allowedFields = ['name'];
        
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
        
        values.push(tagId);
        
        const query = `
            UPDATE tags
            SET ${setClauses.join(', ')}
            WHERE id = $${paramIndex}
            RETURNING *;
        `;
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Тег с ID ${tagId} не найден`));
                } else {
                    resolve({
                        success: true,
                        message: `Тег с ID ${tagId} успешно обновлен`,
                        updatedTag: result.rows[0]
                    });
                }
            })
            .catch(err => {
                if (err.code === '23505') { // unique_violation
                    reject(new Error(`Тег '${updateData.name}' уже существует`));
                } else {
                    reject(err);
                }
            });
    });
}

// Получить тег по ID
export function getTagById(tagId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name, created_at
            FROM tags
            WHERE id = $1;
        `;
        
        const values = [tagId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Тег с ID ${tagId} не найден`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить тег по имени
export function getTagByName(tagName, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name, created_at
            FROM tags
            WHERE name = $1;
        `;
        
        const values = [tagName];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Тег '${tagName}' не найден`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить все теги (с пагинацией)
export function getAllTags(page = 1, limit = 10, client) {
    return new Promise((resolve, reject) => {
        const offset = (page - 1) * limit;
        const query = `
            SELECT id, name, created_at
            FROM tags
            ORDER BY name ASC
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

// Поиск тегов по имени
export function searchTags(searchTerm, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT id, name
            FROM tags
            WHERE name ILIKE $1
            ORDER BY name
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

// Функции для работы со связями тегов

// Добавить тег к детали
export function addTagToDetail(detailId, tagId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT INTO detail_tags (detail_id, tag_id)
            VALUES ($1, $2)
            RETURNING *;
        `;
        
        const values = [detailId, tagId];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows[0]);
            })
            .catch(err => {
                if (err.code === '23505') { // unique_violation
                    reject(new Error('Этот тег уже добавлен к детали'));
                } else if (err.code === '23503') { // foreign_key_violation
                    reject(new Error('Неверный ID детали или тега'));
                } else {
                    reject(err);
                }
            });
    });
}

// Удалить тег из детали
export function removeTagFromDetail(detailId, tagId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM detail_tags
            WHERE detail_id = $1 AND tag_id = $2
            RETURNING *;
        `;
        
        const values = [detailId, tagId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error('Связь между деталью и тегом не найдена'));
                } else {
                    resolve({
                        success: true,
                        message: `Тег удален из детали`,
                        removedRelation: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить все теги для детали
export function getTagsForDetail(detailId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT t.id, t.name
            FROM tags t
            JOIN detail_tags dt ON dt.tag_id = t.id
            WHERE dt.detail_id = $1
            ORDER BY t.name;
        `;
        
        const values = [detailId];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить все детали для тега
export function getDetailsForTag(tagId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT d.id, d.article_number, d.name
            FROM details d
            JOIN detail_tags dt ON dt.detail_id = d.id
            WHERE dt.tag_id = $1
            ORDER BY d.name;
        `;
        
        const values = [tagId];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить все детали с определенным тегом (по имени тега)
export function getDetailsByTagName(tagName, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT d.id, d.article_number, d.name
            FROM details d
            JOIN detail_tags dt ON dt.detail_id = d.id
            JOIN tags t ON t.id = dt.tag_id
            WHERE t.name = $1
            ORDER BY d.name;
        `;
        
        const values = [tagName];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}