


import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  stream: {
    type: String,
    default:''
  },
  interests:{
    type: String,
    default:''
  },
  sector:{
    type:String,
    default:'',
}},{
    timestamps: true
});

const Student = mongoose.model('Student', studentSchema);
export default Student;
