const users = [
    {
        id: 1,
        name: "Алексей Иванов",
        email: "alexey.ivanov@example.com"
    },
    {
        id: 2,
        name: "Мария Смирнова",
        email: "maria.smirnova@example.com"
    },
    {
        id: 3,
        name: "Дмитрий Кузнецов",
        email: "dmitry.kuznetsov@example.com"
    },
    {
        id: 4,
        name: "Анна Попова",
        email: "anna.popova@example.com"
    },
    {
        id: 5,
        name: "Игорь Соколов",
        email: "igor.sokolov@example.com"
    }
];

function findUserById(userSearch, idSearch) {
    const user = users.find((user) => user.id == idSearch);
    if (user === undefined) {
        return null
    }
    else {
        return user
    }
    
}

console.log(findUserById(users, 1))