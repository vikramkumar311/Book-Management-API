const express = require('express')
const fs = require('fs')

const app = express()
app.use(express.json())


// Get Books
app.get('/books', (req, res) => {

    fs.readFile("./db.json", "utf-8", (err, data) => {
        if(err) {
            return res.status(500).json({message:'Error reading file'})
        }
        const parsedData = JSON.parse(data);
        res.status(200).json({message:"Book List", parsedData})
    })
})


// Get book by id
app.get('/books/:bookId', (req, res) => {
    fs.readFile("./db.json", "utf-8", (err, data) => {
        if(err) {
            return res.status(500).send("Error reading file")
        }

        const parsedData = JSON.parse(data);
        const bookId = req.params.bookId;

        const booksArray = Array.isArray(parsedData) ? parsedData : parsedData.books;
        if (!booksArray) {
            return res.status(500).send("Books data not found")
        }

        const book = booksArray.find((book) => bookId == book.id)
        if(!book) {
            return res.status(404).send("Book not found")
        }

        res.status(200).send(book);
    })
})

// Post a book
app.post('/books', (req, res) => {
    try {
        let data = JSON.parse(fs.readFileSync("./db.json", "utf-8"))
        let books = data.books;
        let newBook = {...req.body, id: books[books.length-1].id+1}
        books.push(newBook)
        fs.writeFileSync("./db.json", JSON.stringify(data));
        res.status(200).json("Book added");
    } catch(err) {
        res.status(404).json({message: "Something went wrong"})
    }
})


// update a book
app.put('/books/:bookId', (req, res) => {
    const {bookId} = req.params;
    try {
        let data = JSON.parse(fs.readFileSync("./db.json", "utf-8"))
        let books = data.books;
        let book = books.find((book) => book.id == bookId)
        if(!book) {
            return res.status(404).json({message: "book not found"})
        }
        book.title = "New title"
        fs.writeFileSync("./db.json", JSON.stringify(data))
        res.status(200).json("book updated")
    } catch(err) {
        res.status(404).json({message: "Something wend wrong"})
    }
})


// delete a book
app.delete('/books/:bookId', (req, res) => {
    const {bookId} = req.params;
    try {
        let data = JSON.parse(fs.readFileSync("./db.json", "utf-8"))
        let books = data.books
        books = books.filter((book) => book.id != bookId)
        data.books = books
        fs.writeFileSync("./db.json", JSON.stringify(data))
        res.status(200).json({message:"book deleted"})
    } catch(err) {
        res.status(404).json({message: "Something went wrong"})
    }
})


// Get books by author
app.get("/books/author/:authorName", (req, res) => {
    const {authorName} = req.params;
    try {
        let data = JSON.parse(fs.readFileSync("./db.json", "utf-8"))
        let books = data.books
        books = books.filter((book) => book.author == authorName)
        if(books.length == 0) {
            return res.json({message:"Author doesn't exits"})
        }
        res.status(200).json({message: "Book list", books})
    } catch(err) {
        res.status(404).json({message: "Something went wrong"}) 
    }
})


// Get books by years
app.get("/books/year/:year", (req, res) => {
    const {year} = req.params;
    try {
        let data = JSON.parse(fs.readFileSync("./db.json", "utf-8"))
        let books = data.books
        books = books.filter((book) => book.year == year)
        if(books.length == 0) {
            return res.json({message:"Author doesn't exits"})
        }
        res.status(200).json({message: "Book list", books})
    } catch(err) {
        res.status(404).json({message: "Something went wrong"}) 
    }
})

app.get('/', (req, res) => {
    res.send("Home Page")
})
app.listen(8080, () => {
    console.log("Server is running on: 8080")
})
