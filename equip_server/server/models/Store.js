//интерфейс описания места хранения
export class Store {
    constructor(name, qr, type, address) {
        this.name = name; // number
        this.qr = qr; // number
        this.type = type; // string
        this.address = address; // string
    }
    // Определяем, какие свойства войдут в JSON
    toJSON() {
        return {
            name: this.name,
            qe: this.qr,
            type: this.type,
            addres: this.address,
        };
    }
}

export const TypeStore = {
    //шкаф
    LOCKER: 1,
    //полка
    SHELF: 2,
    //ячейка
    CELL: 3,
};