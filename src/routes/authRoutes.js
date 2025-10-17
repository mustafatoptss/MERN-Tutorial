import express from "express";
import bcrypt from "bcryptjs";
import db from "../db.js"
import jwt from 'jsonwebtoken'

const router = express.Router();

router.post('/register',(req,res)=>{
  const {username,password} = req.body


  const hashedPassword = bcrypt.hashSync(password,8);
  console.log(hashedPassword)

try {

  const insertUser = db.prepare(`INSERT INTO users (username,password) values (?,?)`)
  const result = insertUser.run(username,hashedPassword);
  const defaultTodo = 'hello its your first todo'
  const insertTodo = db.prepare('INSERT INTO todos (user_id,task) values (?,?)');
  insertTodo.run(result.lastInsertRowid,defaultTodo)

const token = jwt.sign({id: result.lastInsertRowid},process.env.JWT_SECRET,{expiresIn: '24h'})
res.json({token})

} catch (error) {
  console.log(`error ${error}`)
  res.sendStatus(503)
}



})

router.post('/login',(req,res)=>{
  const {username,password} = req.body

  try {
    const getUser = db.prepare('SELECT * FROM users WHERE username = ?');
    const user = getUser.get(username);

    if(!user) {return res.status(404).send({message: 'user not found'})}


    const passwordIsValid = bcrypt.compareSync(password,user.password);
     if(!passwordIsValid) {return res.sendStatus(404).send({message: ' password is not valid'})}

console.log(user)
     const token = jwt.sign({id: user.id},process.env.JWT_SECRET,{expiresIn:'24h'})

     res.json({token})


    
  } catch (error) {
    console.log(error.message)
    res.sendStatus(503)
    
  }

})

export default router;