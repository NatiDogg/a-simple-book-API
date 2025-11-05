import express from "express"
import { getAllBooks,getSingleBookById,addNewBook,updateBook,deleteBooks } from "../controllers/bookController.js";
// express router
const bookRouter = express.Router();

// all the routes that are realted to books only

bookRouter.get('/get',getAllBooks);
bookRouter.get('/get/:id',getSingleBookById)
bookRouter.post('/add',addNewBook)
bookRouter.put('/update/:id',updateBook)
bookRouter.delete("/delete/:id",deleteBooks)

export default bookRouter;