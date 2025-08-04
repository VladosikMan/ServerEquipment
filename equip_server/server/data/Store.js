//интерфейс описания места хранения
export class Store {
  constructor(name, qr, type, address) {
    this.name = name;               // number
    this.qr = qr;     // number
    this.type = type;           // string
    this.address = address;           // string
  }
}

export const Color = {
    //шкаф
    LOCKER:1,
    //полка
    SHELF:2,
    //ячейка
    CELL:3,
};

//  name: 'Основной склад №1',
//   qr: 'QR-8A7F3B',
//   type: 1,
//   address: 'ул. Логистическая, 15'