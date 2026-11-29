import db from "../config/db/db.js";
import bcrypt from 'bcrypt'
import { generateToken } from "./auth.controller.js";

export async function createUser(req,res){
    const {name,email,password,role,profile_image,phone} = req.body;
    try{
        const userExist = await db.query('SELECT * FROM users WHERE email=$1',[email])
        if(userExist.rows.length>0) return res.json({success:false,message:"user already exist"});

        const hash = await bcrypt.hash(password,10);
        const user = await db.query('INSERT INTO users (name,email,password,role,profile_image,phone) VALUES ($1,$2,$3,$4,$5,$6) RETURNING*',[name,email,hash,role,profile_image,phone]);
        const token = await generateToken(user.rows[0]);
        res.setHeader("Authorization",`Bearer ${token}`)
        return res.json({success:true,user:user.rows[0],token:token});

    }catch(err){
        console.log(err)
        return res.json({err:err.message});
    }
}

export async function loginUser(req,res) {
    const{email,password}=req.body;
    try{
        const User = await db.query('SELECT * FROM users WHERE email=$1',[email]);
        if(User.rows.length === 0) return res.status(404).json({success:false,message:"no user found"})
        
        const match = await bcrypt.compare(password,User.rows[0].password);
        if(!match) return res.status(400).json({success:false,message:"invalid email or password"});
        
        const token = await generateToken(User.rows[0]);
        res.setHeader("Authorization",`Bearer ${token}`)

        return res.status(200).json({success:true,message:"login successfull",user:User.rows[0],token:token});
    }catch(err){
        console.log(err);
        return res.json(err);
    }
}


export async function getProfile(req, res) {
    try {
        const userId = req.user.id;

        const result = await db.query(
            `SELECT id, name, email
             FROM users
             WHERE id = $1`,
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user: result.rows[0]
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}


