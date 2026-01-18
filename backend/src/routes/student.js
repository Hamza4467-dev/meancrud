import express from "express";
const router=express.Router();
import Student from "../models/student.js";
// post
router.post("/",async(req,res)=>{
  try{
const {name,age,email,studentClass,address,phone}=req.body;
const newStudent=new Student({
  name,
  age,
  email,
  studentClass,
  address,
  phone
})
if(!name || !age || !email || !studentClass || !address || !phone){
  return res.status(400).json({message:"All fields are required"})
}
const exitStudents=await Student.findOne({email})
if(exitStudents){
  return res.status(400).json({message:"Student already exists"})
}
const saveStudent=  await newStudent.save();
res.status(201).json({message:"Student created successfully",saveStudent})

  }catch(error){
    console.log(error)
    res.status(500).json({message:"Internal server error"})
  }
  
})
// get all

router.get("/",async(req,res)=>{
  try {
    const students=await Student.find()
    res.status(200).json({message:"Students fetched successfully",students})

    
  } catch (error) {
     console.log(error)
    res.status(500).json({message:"Internal server error"})
  }
})
// get a student by id

router.get("/:id",async(req,res)=>{
  try{
    const {id}=req.params;
    const student=await Student.findById(id)
    if(!student){
      return res.status(404).json({message:"Student not found"})
    }
    res.status(200).json({message:"Student fetched successfully",student})


  }catch(error){
       console.log(error)
    res.status(500).json({message:"Internal server error"})
  }
})
// update a student by id
router.put("/:id",async(req,res)=>{
  try{
    const {id}=req.params;
    const student=await Student.findById(id)
    if(!student){
      return res.status(404).json({message:"Student not found"})
    }
    const updatedStudent=await Student.findByIdAndUpdate(id,req.body,{new:true})
    res.status(200).json({message:"Student updated successfully",updatedStudent})


  }catch(error){
       console.log(error)
    res.status(500).json({message:"Internal server error"})
  }
})
// delete a student by id
router.delete("/:id",async(req,res)=>{
  try{
    const {id}=req.params;
    const student=await Student.findById(id)
    if(!student){
      return res.status(404).json({message:"Student not found"})
    }
    const deletedStudent=await Student.findByIdAndDelete(id)
    res.status(200).json({message:"Student deleted successfully",deletedStudent})


  }catch(error){
       console.log(error)
    res.status(500).json({message:"Internal server error"})
  }
})
export default router