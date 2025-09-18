import database from "../Services/database.js";
import bcrypt from "bcrypt"

export async function postMember(req,res){
    console.log('POST /Member is requested');
    const bodydata = req.body;

    try {
        if(!bodydata.memEmail || !bodydata.memName){
            return res.json({message:`ERROR memEmail and memName is requested.`,regist:false})
        }
        const chkRow = await database.query({
            text:`SELECT *FROM members WHERE "memEmail"= $1`,
            values:[req.body.memEmail]
        })
        if(chkRow.rowCount !=0){
            return res.json({
                message: `ERROR: memEmail ${req.body.memEmail} is exists.`,regist:false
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
            message: error.message,regist:false
        })
        
    }
}

export async function loginMember(req,res) {
    console.log(`POST /loginMember is requested.`);
    const bodydata = req.body
    try {
        if(!bodydata.loginName || !bodydata.password){
            return res.json({
                message : `ERROR MemEmail and MemName is required.` 
            })
        }
        const result = await  database.query({
            text:`SELECT * FROM members WHERE "memEmail" = $1`,
            values: [req.body.loginName]
        })
        if(result.rowCount ==0){
            return res.json({
                message: `Login Fail`,
                login:false
            })
        }
        const loginOK = await bcrypt.compare(req.body.password,result.rows[0].memHash)
        if(loginOK){
            res.json({
                message:`Login Success`,
                login:true
            })
        }else{
            res.json({
                message:`Login Fail`,
                login:false
            })
        }
    } catch (error) {
        return res.json({
            message: err.message
        })
        
    }
}