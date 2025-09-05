import express from 'express';
import { body, validationResult } from 'express-validator';
import { requestErrorHandler } from "../helpers/helper.mjs";
import { getBookById, getAllBooks, deleteBook, registBook, updateBook } from '../controllers/books.mjs';
import Book from "../models/book.mjs";
// import { registBook } from '../controllers/books.mjs';



const router = express.Router();

// router.get('/', async function(req, res) {
//     const books = await Book.find().sort({ updatedAt: -1 });
//     res.json(books);
//     res.send('/api/books');
// });

// router.get('/:id', async function(req, res) {
//     const _id = req.params.id;
//     const books = await Book.findOne({_id: _id}); 
//     res.json(books);
//     res.send('/api/books');
// });

// router.get('/:id', async function(req, res) {
//     const _id = req.params.id;
//     const books = await Book.findById(_id); 
//     res.json(books);
//     res.send('/api/books');
// });

// router.get('/:id', async function(req, res) {
//     const _id = req.params.id;
//     await Book.deleteOne({ _id }); 
//     res.json({"msg":"Delete succeeded."});
//     res.send('/api/books');
// });

// router.post('/', body('title').notEmpty())
// router.post('/', async function(req, res) {
//     const errors = validationResult(req);

//     if(!errors.isEmpty()){
//         const errs = errors.array();
//         return res.status(400).json(errs);
//     }

//     const book = new Book (req.body);
//     const newBook = await book.save();
//     res.json(newBook);
// });

// router.patch('/:id', async function(req, res) {

//     const { title, description, comment, rating } = req.body;
//     const _id = req.params.id;
//     const book = await Book.findById(_id);
//     if(title !== undefined)book.title = title;
//     if(description !== undefined) book.description = description;
//     if(comment !== undefined) book.comment= comment;
//     if(rating !== undefined) book.rating = rating;
//     await book.save();
//     res.json(book);
// });

router.get('/', requestErrorHandler(getAllBooks));

router.get('/:id', requestErrorHandler(getBookById));

router.post(
    '/', 
    body('title').notEmpty(), 
    body('description').notEmpty(), 
    body('comment').notEmpty(), 
    body('rating').notEmpty().isInt({ min: 1, max: 5 }), 
    // requestErrorHandler(registBook)
    registBook
);

// validator.js
// https://github.com/validatorjs/validator.js
router.patch(
    '/:id', 
    body('title').optional().notEmpty(), 
    body('description').optional().notEmpty(), 
    body('comment').optional().notEmpty(), 
    body('rating').optional().notEmpty().isInt({ min: 1,max: 5 }), 
    // requestErrorHandler(updateBook)
    updateBook
);

router.delete('/:id', requestErrorHandler(deleteBook));

export default router;
