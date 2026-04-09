// ============================================
// Базовый класс
// ============================================
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Метод базового класса
  getInfo() {
    return `Животное: ${this.name}, Возраст: ${this.age} лет`;
  }

  // Метод базового класса
  makeSound() {
    return `${this.name} издает звук...`;
  }

  // Метод базового класса
  eat() {
    return `${this.name} ест корм`;
  }
}

// ============================================
// Производный класс 1
// ============================================
class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age);
    this.breed = breed;
  }

  // Переопределенный метод
  getInfo() {
    return `Собака: ${this.name}, Порода: ${this.breed}, Возраст: ${this.age} лет`;
  }

  // Переопределенный метод
  makeSound() {
    return `${this.name} лает: Гав-гав!`;
  }

  // Новый метод производного класса
  fetch() {
    return `${this.name} приносит мяч`;
  }

  // Новый метод производного класса
  wagTail() {
    return `${this.name} виляет хвостом`;
  }
}

// ============================================
// Производный класс 2
// ============================================
class Cat extends Animal {
  constructor(name, age, color) {
    super(name, age);
    this.color = color;
  }

  // Переопределенный метод
  getInfo() {
    return `Кошка: ${this.name}, Цвет: ${this.color}, Возраст: ${this.age} лет`;
  }

  // Переопределенный метод
  makeSound() {
    return `${this.name} мяукает: Мяу-мяу!`;
  }

  // Новый метод производного класса
  scratch() {
    return `${this.name} царапает диван`;
  }

  // Новый метод производного класса
  purr() {
    return `${this.name} мурлычет`;
  }
}

// ============================================
// ТЕСТОВАЯ ПРОГРАММА - ДЕМОНСТРАЦИЯ РАБОТЫ
// ============================================
console.log('╔═════════════════════════════════════════════════════════════════╗');
console.log('║    Демонстрация работы методов базового и производных классов   ║');
console.log('╚═════════════════════════════════════════════════════════════════╝\n');

// Создание объектов
const dog = new Dog('Рекс', 3, 'Лабрадор');
const cat = new Cat('Мурка', 2, 'оранжевый');
const animal = new Animal('Неизвестное животное', 5);

console.log('--- 1. ТЕСТИРОВАНИЕ ЖИВОТНОГО (базовый класс) ---');
console.log(animal.getInfo());
console.log(animal.makeSound());
console.log(animal.eat());
console.log('');

console.log('--- 2. ТЕСТИРОВАНИЕ СОБАКИ (производный класс) ---');
console.log(dog.getInfo());
console.log(dog.makeSound());
console.log(dog.eat()); // Наследованный метод
console.log(dog.fetch());
console.log(dog.wagTail());
console.log('');

console.log('--- 3. ТЕСТИРОВАНИЕ КОШКИ (производный класс) ---');
console.log(cat.getInfo());
console.log(cat.makeSound());
console.log(cat.eat()); // Наследованный метод
console.log(cat.scratch());
console.log(cat.purr());
console.log('');

console.log('--- 4. ДЕМОНСТРАЦИЯ ПОЛИМОРФИЗМА ---');
const animals = [animal, dog, cat];
console.log('Вызов метода getInfo() для каждого объекта:');
animals.forEach((obj, index) => {
  console.log(`  ${index + 1}. ${obj.getInfo()}`);
});
console.log('');

console.log('Вызов метода makeSound() для каждого объекта:');
animals.forEach((obj, index) => {
  console.log(`  ${index + 1}. ${obj.makeSound()}`);
});
console.log('');

console.log('--- 5. ДЕМОНСТРАЦИЯ ТИПОВ ОБЪЕКТОВ ---');
console.log(`Собака является экземпляром Dog? ${dog instanceof Dog}`);
console.log(`Собака является экземпляром Animal? ${dog instanceof Animal}`);
console.log(`Кошка является экземпляром Cat? ${cat instanceof Cat}`);
console.log(`Кошка является экземпляром Animal? ${cat instanceof Animal}`);
console.log(`Животное является экземпляром Dog? ${animal instanceof Dog}`);
console.log(`Животное является экземпляром Animal? ${animal instanceof Animal}`);
console.log('');

console.log('╔═══════════════════════════════════════════════════════════╗');
console.log('║              Программа выполнена успешно!                 ║');
console.log('╚═══════════════════════════════════════════════════════════╝');



