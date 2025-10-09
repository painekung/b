import database from "../Services/database.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import multer from "multer"

dotenv.config()

// upload part
// กำหนดตำแหน่งที่จะเก็บ file ที่ upload --> img_mem
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'img_mem')
    },
    // กำหนดชื่อ file
    filename: function (req, file, cb) {
        const filename = `${req.body.memEmail}.jpg`
        cb(null, filename)
    }
})
// จำกัดประเภทของไฟล์ที่อัปโหลด
const upload = multer({
    storage: storage,
}).single('file');

export async function uploadMember(req, res) {
   console.log("Upload Member Image")
    upload(req, res, (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        res.status(200).json({ message: 'File uploaded successfully!' });
    });
}


export async function logoutMember(req, res) {
    console.log(`GET /logoutMember is requested.`)
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: true,
            sameSite: 'strict'
        })
        res.json({ message: `Login Fail`, login: false })
    } catch (err) {
        return res.json({
            message: err.message
        })
    }
}

export async function getMember(req, res) {
    console.log(`GET /getMember is requested.`)
    // อ่านค่าจาก Cookies ที่ส่งมาจาก Browser --> Frontend --> Backend
    const token = req.cookies.token
    if (!token) {
        return res.json({ message: `No member`, login: false })
    }
    try {
        const secret_key = process.env.SECRET_KEY //อ่านค่าจาก ENV
        // ตรวจสอบ + แปลง JWT เพื่ออ่านข้อมูล
        const member = jwt.verify(token, secret_key)
        console.log(member)
        return res.json({
            memEmail: member.memEmail,
            memName: member.memName,
            dutyId: member.dutyId,
            login: true
        })
    } catch (err) {
        // ถ้ามีการเปลี่ยนแปลง Token/Signature ไม่ถูกต้อง จะเกิด Error
        console.log(err.message)
        return res.json({ message: `The information was falsified.`, login: false })
    }
}

export async function postMember(req,res){
    console.log('POST /Member is requested..');
    const bodydata = req.body;
    console.log(req.body)
    try {
        if(!bodydata.memEmail || !bodydata.memName){
            return res.json({message:`ERROR memEmail and memName is requested.`,regist:false})
        }
        const chkRow = await database.query({
            text:`SELECT *FROM members WHERE "memEmail"= $1`,
            values:[req.body.memEmail]
        })

        console.log(chkRow)
        if(chkRow.rowCount !=0){
            return res.json({
                message: "ERROR: memEmail ${req.body.memEmail} is exists.,regist:false"
            })
        }
        const pwd = req.body.password
        const saltround = 11
        const pwdHash = await bcrypt.hash(pwd, saltround);
        const result = await database.query({
            text:` INSERT INTO "members" ("memEmail","memName","memHash")
            VALUES ($1,$2,$3)`,
            values:[
                req.body.memEmail,
                req.body.memName,
                // req.body.memHash,
                pwdHash
            ]
        })
        bodydata.createDate = new Date();
        bodydata.message = "Register Ok kub pom"
        bodydata.regist = true
        res.json(bodydata);
    } catch (error) {
        return res.json({
            message: error.message,
            regist:false
        })
        
    }
}

export async function loginMember(req,res) {
    console.log("POST /loginMember is requested.");
    const bodydata = req.body
    try {
        if(!bodydata.loginName || !bodydata.password){
            return res.json({
                message : "ERROR MemEmail and MemName is required. "
            })
        }
        const result = await  database.query({
            text:`SELECT * FROM members WHERE "memEmail" = $1`,
            values: [req.body.loginName]
        })
        if(result.rowCount ==0){
            return res.json({
                message: "Login Fail",
                login:false
            })
        }
        const loginOK = await bcrypt.compare(req.body.password,result.rows[0].memHash)
        if(loginOK){

            // กำหนด patload ของ token
            const  theuser = {
                memEmail:result.rows[0].memEmail,
                memName:result.rows[0].memName,
                dutyId:result.rows[0].dutyId
            }
            const secret_key = process.env.SECRET_KEY // อ่านค่า จาก env
            const token = jwt.sign(theuser,secret_key,{expiresIn:'1h'}) // สร้าง Token

            // Create Cookie
            res.cookie('token',token,{
                maxAge:3600000, // 3,600,000 ms -- > 60 minutes = 1 hr
                httpOnly:true, // ป้องกันการเข้าถึง token ผ่าน JS (ป้องกัน XSS)
                secure:true,
                sameSite:'strict' // ป้องกันส่ง cookie ข้าม Domain แนะนำ true
            })

            res.json({
                message:`Login Success`,
                login:true
            })

        }else{
            res.clearCookie('token',{
                // maxAge:3600000, // 3,600,000 ms -- > 60 minutes = 1 hr
                httpOnly:true, // ป้องกันการเข้าถึง token ผ่าน JS (ป้องกัน XSS)
                secure:true,
                sameSite:'strict' // ป้องกันส่ง cookie ข้าม Domain แนะนำ true
            })
            res.json({
                message:`Login Fail`,
                login:false
            })
        }
    } catch (error) {
        console.log(error)
        return res.json({
            message: err.message
        })
        
    }
}