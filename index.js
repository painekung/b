import express from 'express';
import pkg, { Connection }  from 'pg';
// import database from './Services/database.js';
import dotenv from 'dotenv';
import bodyparser from 'body-parser';
import productRoute from "./routes/productRoute.js"
import cors from "cors"
import memberRoute from "./routes/memberRoute.js"
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken'
import cartRoute from "./routes/cartRoute.js"

dotenv.config();

const { Pool } = pkg;


const app = express();
// เรียกใช้ body-parser เพื่อให้สามารถรับข้อมูล JSON ได้
const port = process.env.PORT;

app.use(express.json()); // ✅ parse JSON body
app.use(express.urlencoded({ extended: true })); // ✅ parse form-urlencoded

app.use(cors({
    origin:[
      'http://localhost:4173',
      'http://127.0.0.1:4173',
      'http://localhost:5173',
      'http://127.0.0.1:5173'
    ], //Domain ของ Frontend
    methods:['GET','POST','PUT','DELETE'], //Method ที่อนุญาต
    credentials:true  //ให้ส่งข้อมูล Header+Cookie ได้
}))

app.use("/img_pd",express.static("img_pd"))
app.use("/img_mem",express.static("img_mem"))

app.use(bodyparser.json());
app.use(cookieParser())
app.use(cartRoute)
app.use(productRoute)
app.use(memberRoute)


// const database = new Pool({
  //   //connectionString:`postgres://username:${encodeURIComponent(`password`)}@host:port/NameDatabase`,
  //   connectionString: `postgres://dev:${encodeURIComponent(`1234`)}@localhost:5432/kushop`,
  // })
  
// app.post('/products',async(req,res)=>{
//     console.log('POST /products is request.');
//     const bodydata = req.body;
//     try {
//       if(!bodydata.pdId || !bodydata.pdName){
//         return res.status(422).json({message: `ERROR pdId and pdName is required`});
//       }
//       const chkRow = await database.query({
//         text : `SELECT * FROM products WHERE "pdId" = $1`,
//         values:[bodydata.pdId]
//       })
//       // if(chkRow.rowCount !=0){
//       //   return res.status(409).json({message:`ERROR pdId ${bodydata.pdId} is exists `});
//       // }

//       const result = await database.query({
//         text:`  INSERT INTO products ("pdId","pdName","pdPrice","pdRemark","pdTypeId","brandId") 
//                 VALUES ($1, $2, $3, $4, $5, $6)`,
//         values: [
//           req.body.pdId,
//           req.body.pdName,
//           req.body.pdPrice,
//           req.body.pdRemark,
//           req.body.pdTypeId,
//           req.body.brandId
//         ]
//       })
//       // อ่านค่าวันปัจจุบัน
       
//       const datetime = new Date();
//       bodydata.createData = datetime.toUTCString();
//       bodydata.message="ok"
//       res.status(201).json(bodydata)
      
//     } catch (error) {
//       return res.status(500).json({message:error.message})
//     }


  
    
// })

app.get('/', (req, res) => {
  console.log('GET / is request');
  res.send('<h1>Hello Database PostgresSQL</h1>');
});

app.get('/database',(req,res)=>{
  console.log('GET /database is request');
  res.status(200).json({
    message: 'Database connection established successfully',
  });
});

// app.get('/products',async(req,res)=>{
//   console.log('GET /products is request');
//   try{
//     const strQuery = 'SELECT * FROM products';
//     const result =await database.query(strQuery);
//     return res.status(200).json(result.rows)
//     res.send(`
//       <h1>Products List</h1>
//       <p><span style="text-transform: uppercase; font-weight: bold;">Id:</span> <span style="text-transform: lowercase;">${result.rows[0].pdId}</span></p>
//       <p><span style="text-transform: uppercase; font-weight: bold;">Name:</span> <span style="text-transform: lowercase;">${result.rows[0].pdName}</span></p>
//       <p><span style="text-transform: uppercase; font-weight: bold;">Price:</span> <span style="text-transform: lowercase;">${result.rows[0].pdPrice}</span></p>
//     `);

//   }
//   catch(err){
//     console.log(`Database error: ${err.message}`);
//     return res.status(500).json({
//       message:err.message
//     });
//   }
  

// });
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// My ip http://10.64.59.35:3000/products
