// Добавить запись в журнал
export function addJournalEntry(entry, client) {
    return new Promise((resolve, reject) => {
        // Проверка обязательных полей
        if (!entry.user_id || !entry.detail_id || !entry.type_action) {
            return reject(new Error('user_id, detail_id и type_action обязательны'));
        }

        const values = [
            entry.comment || null,
            entry.type_action,
            entry.user_id,
            entry.detail_id,
            entry.date || new Date().getTime(),
        ];
        
        const query = `
            INSERT INTO journal (comment, type_action, user_id, detail_id, date)
            VALUES ($1, $2, $3, $4, $5)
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

// Удалить запись журнала по ID
export function deleteJournalEntryById(entryId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            DELETE FROM journal
            WHERE id = $1
            RETURNING *;
        `;
        
        const values = [entryId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Запись журнала с ID ${entryId} не найдена`));
                } else {
                    resolve({
                        success: true,
                        message: `Запись журнала с ID ${entryId} успешно удалена`,
                        deletedEntry: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Обновить запись журнала по ID
export function updateJournalEntryById(entryId, updateData, client) {
    return new Promise((resolve, reject) => {
        const setClauses = [];
        const values = [];
        let paramIndex = 1;
        
        // Разрешенные для обновления поля
        const allowedFields = ['comment', 'type_action', 'user_id', 'detail_id','date'];
        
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
        
        values.push(entryId);
        
        const query = `
            UPDATE journal
            SET ${setClauses.join(', ')}
            WHERE id = $${paramIndex}
            RETURNING *;
        `;
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Запись журнала с ID ${entryId} не найдена`));
                } else {
                    resolve({
                        success: true,
                        message: `Запись журнала с ID ${entryId} успешно обновлена`,
                        updatedEntry: result.rows[0]
                    });
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить запись журнала по ID
export function getJournalEntryById(entryId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                j.id, j.comment, j.type_action,j.date,
                j.user_id, u.name || ' '  AS user_name,
                j.detail_id, d.name AS detail_name
            FROM journal j
            JOIN users u ON j.user_id = u.id
            JOIN details d ON j.detail_id = d.id
            WHERE j.id = $1;
        `;
        
        const values = [entryId];
        
        client.query(query, values)
            .then(result => {
                if (result.rowCount === 0) {
                    reject(new Error(`Запись журнала с ID ${entryId} не найдена`));
                } else {
                    resolve(result.rows[0]);
                }
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить все записи журнала (с пагинацией)
export function getAllJournalEntries(page = 1, limit = 10, client) {
    return new Promise((resolve, reject) => {
        const offset = (page - 1) * limit;
        const query = `
            SELECT 
                j.id, j.date, j.comment, j.type_action,
                j.user_id, u.first_name || ' ' || u.last_name AS user_name,
                j.detail_id, d.name AS detail_name
            FROM journal j
            JOIN users u ON j.user_id = u.id
            JOIN details d ON j.detail_id = d.id
            ORDER BY j.date DESC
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

// Получить записи журнала по ID пользователя
export function getJournalEntriesByUserId(userId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                j.id, j.date, j.comment, j.type_action,
                d.name AS detail_name, d.article_number
            FROM journal j
            JOIN details d ON j.detail_id = d.id
            WHERE j.user_id = $1
            ORDER BY j.date DESC
            LIMIT 100;
        `;
        
        const values = [userId];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Получить записи журнала по ID детали
export function getJournalEntriesByDetailId(detailId, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                j.id, j.date, j.comment, j.type_action,
                u.first_name || ' ' || u.last_name AS user_name
            FROM journal j
            JOIN users u ON j.user_id = u.id
            WHERE j.detail_id = $1
            ORDER BY j.date DESC
            LIMIT 100;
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

// Получить записи журнала по типу действия
export function getJournalEntriesByActionType(actionType, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                j.id, j.date, j.comment,
                u.first_name || ' ' || u.last_name AS user_name,
                d.name AS detail_name
            FROM journal j
            JOIN users u ON j.user_id = u.id
            JOIN details d ON j.detail_id = d.id
            WHERE j.type_action = $1
            ORDER BY j.date DESC
            LIMIT 100;
        `;
        
        const values = [actionType];
        
        client.query(query, values)
            .then(result => {
                resolve(result.rows);
            })
            .catch(err => {
                reject(err);
            });
    });
}

// Поиск записей по комментарию
export function searchJournalEntries(searchTerm, client) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                j.id, j.date, j.comment, j.type_action,
                u.first_name || ' ' || u.last_name AS user_name,
                d.name AS detail_name
            FROM journal j
            JOIN users u ON j.user_id = u.id
            JOIN details d ON j.detail_id = d.id
            WHERE j.comment ILIKE $1
            ORDER BY j.date DESC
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