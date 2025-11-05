import bookModel from "../models/bookModel.js";
export const getAllBooks = async (req,res)=>{
        
        try {
         const allBooks = await bookModel.find({});
         if(allBooks.length > 0){
                res.status(200).json({
                        success: true,
                        message: "list of books fetched sucessfully!",
                        data: allBooks
                })
         }
         else{
                res.status(404).json({
                        success:false,
                        message: "no books found in collection"
                })
         }
            
        } catch (error) {
             res.status(500).json({
                success: false,
                message: error.message
             })
        }
}
export const getSingleBookById = async (req,res)=>{
        try {
           const {id}  = req.params;
           const book = await bookModel.findById(id);

           if(book){
                res.status(200).json({
                success: true,
                message: `here is the single book you have requested for`,
                data: book
           })
           }
           else{
              res.status(404).json({
                success: false,
                message: `no book found for that Id`
           })  
           }
           
        } catch (error) {
            res.status(500).json({
               sucess: false,
               message: `Error: ${error.message}`
            })
        } 
}
export const addNewBook = async (req,res)=>{
        try {
           const newBookFormData = req.body;
           const newlyCreatedBook = await bookModel.create(newBookFormData);
           if(newlyCreatedBook){
            res.status(201).json({
                success: true,
                message: "Book added Sucessfully!",
                data: newlyCreatedBook
            })

           }

        } catch (error) {
            res.json({
                success: false,
                message: error.message
            })
        }
}
export const updateBook = async (req,res)=>{
        try {
         const newBookFormData = req.body
          const {id} = req.params;
          const updateBook = await bookModel.findByIdAndUpdate(id, newBookFormData)
          if(updateBook){
                res.status(201).json({
                 success: true,
                 message: "book updated sucessfully!"
                })
          }
          else{
                res.status(404).json({
                        success: false,
                        message: "no book found to update"
                })
          }
        } catch (error) {
              res.status(500).json({
                        success: false,
                        message: error.message
                });
        }
}
export const deleteBooks = async (req,res)=>{
        try {
           const {id} = req.params;
          const deletedBook = await bookModel.findByIdAndDelete(id);
            if(!deletedBook){
               res.status(404).json({
                success:false,
                message: "No Book found to be Deleted"
               })
            }
             
             res.status(201).json({
                success: true,
                message: "book deleted successfully!",
                deletedBook: deletedBook
             })
        
        } catch (error) {
              res.json({
                success: false,
                message: error.message
            })
        }
}