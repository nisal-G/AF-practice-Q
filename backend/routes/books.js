const express = require('express');
const Book = require('../model/Book');
const router = express.Router();

//Create books
router.post('/', async(req, res) => {
    try {
        const book = new Book(req.body);
        const savedBook = await book.save();
        res.status(201).json(savedBook);

    } catch (error) {
        res.status(400).json({message : error.message})
    }
});

//Read all books
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({message : error.message});
    }
});

//Read One book 
router.get('/:id', async(req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if(!book) {
            return res.status(404).json({message : 'Book not found !'})
        }
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({message : error.message});
    }
});

//Update one book 
router.put('/:id', async(req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after', runValidators: true }
        );
        if (!updatedBook) {
            return res.status(404).json({message : 'Book is not found !'})
        }
        res.status(200).json(updatedBook);
    } catch (error) {
        res.status(400).json({message : error.message})
    }
});

//Delete a Book
router.delete('/:id', async(req, res) => {
    try{
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) {
            return res.status(404).json({message : 'Book not Found'});
        }
        res.status(200).json({message : 'Book is deleted Successfully'});

    } catch (error) {
        res.status(500).json({message : error.message})
    }
})

module.exports = router;