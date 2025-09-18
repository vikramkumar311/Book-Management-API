const express = require('express')
const fs = require('fs')

const app = express()

// Get Books
app.get('/books', (req, res) => {

    fs.readFile("./db.json", "utf-8", (err, data) => {
        if(err) {
            return res.status(500).send('Error reading file')
        }
        const parsedData = JSON.parse(data);
        res.status(200).send(parsedData)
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

})


app.listen(8080, () => {
    console.log("Server is running on: 8080")
})
