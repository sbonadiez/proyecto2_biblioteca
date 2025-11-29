import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function register(req,res){
  const {name,email,password} = req.body;
  const hash = bcrypt.hashSync(password,10);
  const user = await User.create({name,email,password:hash,permissions:[]});
  res.json(user);
}

export async function login(req,res){
  const {email,password} = req.body;
  const user = await User.findOne({email,disabled:false});
  if(!user) return res.status(400).json({error:'Invalid'});
  if(!bcrypt.compareSync(password,user.password)) return res.status(400).json({error:'Invalid'});
  const token = jwt.sign({id:user._id,permissions:user.permissions}, process.env.JWT_SECRET);
  res.json({token});
}

export async function getUser(req,res){
  const user = await User.findById(req.user.id);
  res.json(user);
}

export async function updateUser(req,res){
  const {id} = req.params;
  if(req.user.id!==id && !req.user.permissions.includes('edit_users'))
    return res.status(403).json({error:'Denied'});
  const updated = await User.findByIdAndUpdate(id, req.body, {new:true});
  res.json(updated);
}

export async function deleteUser(req,res){
  const {id} = req.params;
  if(req.user.id!==id && !req.user.permissions.includes('disable_users'))
    return res.status(403).json({error:'Denied'});
  const updated = await User.findByIdAndUpdate(id,{disabled:true},{new:true});
  res.json(updated);
}
