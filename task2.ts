// MARK: 1. Создайте интерфейс IVehicle: Методы: - getDetails(): string — возвращает информацию о транспортном средстве. - start(): string — возвращает строку "The vehicle is starting".
interface IVehicle {
    getDetails(): string,
    start(): string
}

// MARK: 2. Создайте абстрактный класс Vehicle, который имплементирует IVehicle: Реализуйте конструктор с полями: make (строка), model (строка), Добавьте методы:, start, возвращающего строку: "The vehicle {make} {model} is starting."., Абстрактный метод getDetails, который нужно реализовать в классах-наследниках.

abstract class Vehicle implements IVehicle {
  protected make: string
  protected model: string
  constructor(make: string, model: string) {
    this.make = make;
    this.model = model;
  }
  start(): string {
    return `The vehicle ${this.make} ${this.model} is starting.`;
  }
  abstract getDetails(): string
}


//MARK: 3. Создайте класс Car, который наследует Vehicle: Добавляет поле year (число). Реализует метода getDetails, возвращающего строку: "{make} {model}, {year}".

class Car extends Vehicle {
    constructor(make: string, model: string, private year: number) {
        super(make, model)
    }
    getDetails(): string {
        return `${this.make} ${this.model}, ${this.year}`
    }
}

// MARK: 4. Создайте объект класса Car и проверьте работоспособность
const testCar = new Car('Nissan', 'Skyline R33 GT-R', 1995)
console.log(testCar.start())
console.log(testCar.getDetails())