import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
      title: {
        type: String,
        required: [true, "book title is required"],
        trim: true,
        maxLength : [100, 'book title cant be more than 100 characters']
      },
       author: {
        type: String,
        required: [true, "Author name is required"],
        trim: true,
      },
      year: {
       type: Number,
       required: [true, "publication year is required"],
       min: [1000, "year must but atleast 1000"],
       max: [new Date().getFullYear(), "year cant be in the future"]
      },
      createdAt: {type: Date, default: Date.now}

});

const bookModel = mongoose.models.book || mongoose.model("book",bookSchema);
export default bookModel;