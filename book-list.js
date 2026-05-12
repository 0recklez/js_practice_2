const books = [
    {
        title: "Мастер и Маргарита",
        author: "Михаил Булгаков",
        genres: ["Роман", "Фантастика", "Сатира"],
        isRead: true
    },
    {
        title: "Преступление и наказание",
        author: "Фёдор Достоевский",
        genres: ["Роман", "Психология", "Классика"],
        isRead: false
    },
    {
        title: "Гарри Поттер и философский камень",
        author: "Дж. К. Роулинг",
        genres: ["Фэнтези", "Приключения"],
        isRead: true
    },
    {
        title: "1984",
        author: "Джордж Оруэлл",
        genres: ["Антиутопия", "Фантастика", "Политика"],
        isRead: false
    },
    {
        title: "Шерлок Холмс",
        author: "Артур Конан Дойл",
        genres: ["Детектив", "Классика"],
        isRead: true
    }
];

function getBooksByGenre(genre) {
    return books
    .filter((book) => book.genres.includes(genre))
    .map((book) => book.title)
}

function markAsRead(title) {
    const book = books.find((book) => book.title === title);
    return !book ? `такой книги нет` : (book.isRead = true, `книга добавлена`);

}

console.log(getBooksByGenre("Роман"))
console.log(books[3].isRead)
console.log(markAsRead("1984"))
console.log(books[3].isRead)