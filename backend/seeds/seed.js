import 'dotenv/config';import mongoose from 'mongoose';import bcrypt from 'bcryptjs';import User from '../models/User.js';import Subject from '../models/Subject.js';import Exam from '../models/Exam.js';import Mark from '../models/Mark.js';import {getGrade} from '../utils/grades.js';
await mongoose.connect(process.env.MONGODB_URI);await Promise.all([User.deleteMany({}),Subject.deleteMany({}),Exam.deleteMany({}),Mark.deleteMany({})]);
const [teacher,student]=await User.create([
{name:'ProTech Teacher',email:'teacher@protech.demo',password:await bcrypt.hash('Teacher@123',12),role:'teacher'},
{name:'Demo Student',email:'student@protech.demo',password:await bcrypt.hash('Student@123',12),role:'student',rollNo:'CS2026001'}]);
const subjects=await Subject.create([{name:'Data Structures',code:'CS301',credits:4,semester:3},{name:'Database Management Systems',code:'CS302',credits:4,semester:3},{name:'Operating Systems',code:'CS303',credits:3,semester:3},{name:'Computer Networks',code:'CS304',credits:3,semester:3}]);
const exam=await Exam.create({name:'Semester 3 Regular Examination',semester:3,academicYear:'2026-27',maxMarks:100});
for(const [i,s] of subjects.entries()){const marks=[86,92,74,67][i];const p=marks;const g=getGrade(p);await Mark.create({studentId:student._id,examId:exam._id,subjectId:s._id,marksObtained:marks,total:100,percentage:p,...g});}
console.log('Seed complete. Demo teacher: teacher@protech.demo / Teacher@123');console.log('Demo student: student@protech.demo / Student@123');await mongoose.disconnect();
