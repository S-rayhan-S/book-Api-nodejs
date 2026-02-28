const Book = require("../models/books")


const getAllBooks = async(req, res) => {
    res.send("API Working");
    console.log("Hello!!!!!!");
};
// app.get("/", (req, res) => {
//     res.send("API Working");
//     console.log("Hello!!!!!!");
// });
const getSingleBookById = async(req, res) => {
    res.json({ message: "Single Book retured" });
};

const addNewBook = async(req, res) => {
    try {
        const newBookFromData = req.body;
        const newlyCreatedBook = await Book.create(newBookFromData);

        // Check if the book was actually created in the DB
        if (newlyCreatedBook) {
            return res.status(201).json({
                success: true,
                message: "Book added successfully",
                data: newlyCreatedBook,
            });
        }
    } catch (e) {
        console.log(e);
        return res.status(500).json({
            success: false, // Fixed typo from 'sucess'
            message: "Something went wrong! Please try again",
        });
    }
    console.log("New Book added!")
};

const updateBook = async(req, res) => {
    res.json({ message: "Single Book Updated" });
};

const deleteBook = async(req, res) => {
    res.json({ message: "Single Book Deleted" });
};
module.exports = {
    getAllBooks,
    getSingleBookById,
    addNewBook,
    updateBook,
    deleteBook
};