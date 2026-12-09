import {Router} from 'express';import Exam from '../models/Exam.js';import {protect,allowRoles} from '../middleware/auth.js';
const router=Router();router.get('/',protect,async(req,res,next)=>{try{res.json(await Exam.find(req.query.semester?{semester:Number(req.query.semester)}:{}).sort({semester:1,createdAt:-1}))}catch(e){next(e)}});
router.post('/',protect,allowRoles('teacher'),async(req,res,next)=>{try{const e=await Exam.create(req.body);res.status(201).json(e)}catch(e){next(e)}});
router.delete('/:id',protect,allowRoles('teacher'),async(req,res,next)=>{try{const e=await Exam.findByIdAndDelete(req.params.id);if(!e)return res.status(404).json({message:'Exam not found'});res.json({message:'Exam deleted'})}catch(e){next(e)}});export default router;
