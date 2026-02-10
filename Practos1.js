const users = [
  { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
  { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
  { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

function getActiveUsers(usersArray) {
  return usersArray.filter(user => user.isActive);
}

const getUserNames = (usersArray) => {
  return usersArray.map(user => user.name);
};

function findUserById(usersArray, id) {
  const foundUser = usersArray.find(user => user.id === id);
  return foundUser || null;
}

function getUsersStatistics(usersArray) {
  const total = usersArray.length;
  const active = usersArray.filter(user => user.isActive).length;
  
  return {
    total: total,
    active: active,
    inactive: total - active
  };
}

function getAverageAge(usersArray) {
  if (usersArray.length === 0) return 0;
  
  const totalAge = usersArray.reduce((sum, user) => sum + user.age, 0);
  return totalAge / usersArray.length;
}

function groupUsersByCity(usersArray) {
  return usersArray.reduce((result, user) => {
    if (!result[user.city]) {
      result[user.city] = [];
    }
    result[user.city].push(user);
    return result;
  }, {});
}

console.log("Задание 1: Активные пользователи");
const activeUsers = getActiveUsers(users);
console.log(activeUsers);

console.log("\nЗадание 2: Имена пользователей");
const userNames = getUserNames(users);
console.log(userNames);

console.log("\nЗадание 3: Поиск пользователя по ID");
const foundUser = findUserById(users, 3);
console.log(foundUser);
const notFoundUser = findUserById(users, 99);
console.log(notFoundUser);

console.log("\nЗадание 4: Статистика пользователей");
const stats = getUsersStatistics(users);
console.log(stats);

console.log("\nЗадание 5: Средний возраст");
const averageAge = getAverageAge(users);
console.log(averageAge.toFixed(2));

console.log("\nЗадание 6: Группировка по городам");
const groupedByCity = groupUsersByCity(users);
console.log(groupedByCity);

console.log("\nДополнительные проверки");

const activeMoscowUsers = users.filter(user => user.isActive && user.city === "Moscow");
console.log("Активные пользователи из Москвы:", activeMoscowUsers);

const usersOver20 = users.filter(user => user.age > 20);
console.log("Пользователи старше 20 лет:", usersOver20);

const cityCounts = users.reduce((acc, user) => {
  acc[user.city] = (acc[user.city] || 0) + 1;
  return acc;
}, {});
console.log("Количество пользователей по городам:", cityCounts);