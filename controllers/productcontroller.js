import database from "../Services/database.js"

export async function getSearchProduct(req,res){
  console.log(`GET / SearchProduct id =  ${req.params.id} is  requested`)
    try {
       const result = await database.query({
        text:`SELECT p.*,
                        (
                          SELECT row_to_json(brand_obj)
                          FROM ( SELECT "brandId","brandName"
                              FROM brands
                              WHERE "brandId" =p."brandId")brand_obj
                        )AS brand,
                        (
                          SELECT row_to_json(pdt_obj)
                          FROM ( SELECT "pdTypeId","pdTypeName"
                              FROM "pdTypes"
                              WHERE "pdTypeId" =p."pdTypeId")pdt_obj

                        )AS pdt
                        FROM products p
                        WHERE (
                          p."pdId" ILIKE  $1 
                          OR p."pdName" ILIKE  $1
                          OR p."pdRemark" ILIKE  $1

                        )`,
        values:[`%${req.params.id}%`]
       });
        // const strQuery=`SELECT p.*,
        //                 (
        //                   SELECT row_to_json(brand_obj)
        //                   FROM ( SELECT "brandId","brandName"
        //                       FROM brands
        //                       WHERE "brandId" =p."brandId")brand_obj
        //                 )AS brand,
        //                 (
        //                   SELECT row_to_json(pdt_obj)
        //                   FROM ( SELECT "pdTypeId","pdTypeName"
        //                       FROM "pdTypes"
        //                       WHERE "pdTypeId" =p."pdTypeId")pdt_obj

        //                 )AS pdt
        //                 FROM products p`
        // const result = await database.query(strQuery);
        return res.status(200).json(result.rows)
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }

}


export async function getThreeProduct(req,res){
    console.log(`GET /products/ is get Three Product requested`)
    try {
       const result = await database.query({
        text:`SELECT p.*,
                        (
                          SELECT row_to_json(brand_obj)
                          FROM ( SELECT "brandId","brandName"
                              FROM brands
                              WHERE "brandId" =p."brandId")brand_obj
                        )AS brand,
                        (
                          SELECT row_to_json(pdt_obj)
                          FROM ( SELECT "pdTypeId","pdTypeName"
                              FROM "pdTypes"
                              WHERE "pdTypeId" =p."pdTypeId")pdt_obj

                        )AS pdt
                        FROM products p
                        ORDER BY "pdId"
                        LIMIT 3`,
       });
        return res.status(200).json(result.rows)
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }
}



export async function getAllproducts(req,res){
    console.log(`GET /products/ is requested`)
    try {
       const result = await database.query({
        text:`SELECT p.*,
                        (
                          SELECT row_to_json(brand_obj)
                          FROM ( SELECT "brandId","brandName"
                              FROM brands
                              WHERE "brandId" =p."brandId")brand_obj
                        )AS brand,
                        (
                          SELECT row_to_json(pdt_obj)
                          FROM ( SELECT "pdTypeId","pdTypeName"
                              FROM "pdTypes"
                              WHERE "pdTypeId" =p."pdTypeId")pdt_obj

                        )AS pdt
                        FROM products p
                        ORDER BY "pdId"`,
       });
        // const strQuery=`SELECT p.*,
        //                 (
        //                   SELECT row_to_json(brand_obj)
        //                   FROM ( SELECT "brandId","brandName"
        //                       FROM brands
        //                       WHERE "brandId" =p."brandId")brand_obj
        //                 )AS brand,
        //                 (
        //                   SELECT row_to_json(pdt_obj)
        //                   FROM ( SELECT "pdTypeId","pdTypeName"
        //                       FROM "pdTypes"
        //                       WHERE "pdTypeId" =p."pdTypeId")pdt_obj

        //                 )AS pdt
        //                 FROM products p`
        // const result = await database.query(strQuery);
        return res.status(200).json(result.rows)
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }
}

export async function getProductsById(req,res){
    console.log(`GET /products/id ${req.params.id} requested`)
    try {
       const result = await database.query({
        text:`SELECT p.*,
                        (
                          SELECT row_to_json(brand_obj)
                          FROM ( SELECT "brandId","brandName"
                              FROM brands
                              WHERE "brandId" =p."brandId")brand_obj
                        )AS brand,
                        (
                          SELECT row_to_json(pdt_obj)
                          FROM ( SELECT "pdTypeId","pdTypeName"
                              FROM "pdTypes"
                              WHERE "pdTypeId" =p."pdTypeId")pdt_obj

                        )AS pdt
                        FROM products p
                        WHERE p."pdId" = $1`,
        values:[req.params.id]
       });
        // const strQuery=`SELECT p.*,
        //                 (
        //                   SELECT row_to_json(brand_obj)
        //                   FROM ( SELECT "brandId","brandName"
        //                       FROM brands
        //                       WHERE "brandId" =p."brandId")brand_obj
        //                 )AS brand,
        //                 (
        //                   SELECT row_to_json(pdt_obj)
        //                   FROM ( SELECT "pdTypeId","pdTypeName"
        //                       FROM "pdTypes"
        //                       WHERE "pdTypeId" =p."pdTypeId")pdt_obj

        //                 )AS pdt
        //                 FROM products p`
        // const result = await database.query(strQuery);
        return res.status(200).json(result.rows)
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }
}

export async function postProduct(req,res){
        console.log('POST /products is request.');
        const bodydata = req.body;
        try {
          if(!bodydata.pdId || !bodydata.pdName){
            return res.status(422).json({message: `ERROR pdId and pdName is required`});
          }
          const chkRow = await database.query({
            text : `SELECT * FROM products WHERE "pdId" = $1`,
            values:[bodydata.pdId]
          })
          // if(chkRow.rowCount !=0){
          //   return res.status(409).json({message:`ERROR pdId ${bodydata.pdId} is exists `});
          // }
    
          const result = await database.query({
            text:`  INSERT INTO products ("pdId","pdName","pdPrice","pdRemark","pdTypeId","brandId") 
                    VALUES ($1, $2, $3, $4, $5, $6)`,
            values: [
              req.body.pdId,
              req.body.pdName,
              req.body.pdPrice,
              req.body.pdRemark,
              req.body.pdTypeId,
              req.body.brandId
            ]
          })
          // อ่านค่าวันปัจจุบัน
           
          const datetime = new Date();
          bodydata.createData = datetime.toUTCString();
          bodydata.message="6630200152"
          res.status(201).json(bodydata)
          
        } catch (error) {
          return res.status(500).json({message:error.message})
        } 
}

export async function putProduct(req,res) {
    console.log(`PUT /products is requested`);
    try {
        const bodydata = req.body
        console.log(bodydata)
        const result = await database.query({
            text:`UPDATE products 
                  SET "pdName" = $1, 
                  "pdPrice" = $2, 
                  "pdRemark" = $3, 
                  "pdTypeId" = $4, 
                  "brandId" = $5
                  WHERE "pdId" = $6`,
            values: [
                bodydata.pdName,
                bodydata.pdPrice,
                bodydata.pdRemark,
                bodydata.pdTypeId,
                bodydata.brandId,
                req.params.id
            ]
        });
        if(result.rowCount === 0) {
            return res.status(404).json({message: `Product with id ${req.params.id} not found`});    
        }
        const datetime = new Date();
        bodydata.updateDate = datetime
        bodydata.message = "Product updated successfully OK";
        return res.status(200).json(bodydata);
        
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}

export async function deleteproduct(req,res){
  console.log(`DELETE /products/${req.params.id} is requested`);
  try {
    const bodydata = req.body;
    const result = await database.query({
      text: `DELETE FROM products 
              WHERE "pdId" = $1`,
      values: [req.params.id]
    })
    if(result.rowCount === 0) {
      return res.status(404).json({message: `Product with id ${req.params.id} not found`}); 
    }
    return res.status(200).json({
      message: `Product with id ${req.params.id} deleted successfully`
    });
  } catch (error) {
    return res.status(500).json({message:error.message})
  }
}

export async function getProductsByBrandId(req,res){
  console.log(`GET /products/brands/id is requested`);
  try {
    const result = await database.query({
      text: `SELECT p.*, 
              (
                SELECT row_to_json(pdt_obj)
                FROM (SELECT "pdTypeId", "pdTypeName"
                      FROM "pdTypes"
                      WHERE "pdTypeId" = p."pdTypeId")pdt_obj
              )AS pdt
              FROM products p
              WHERE p."brandId" ILIKE  $1`,
            values:[req.params.id]
          })
          return res.status(200).json(result.rows)
    
  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}

// export async function getProducts(req,res) {
//     app.get('/products',async(req,res)=>{
//     console.log('GET /products is request');
//     try{
//       const strQuery = 'SELECT * FROM products';
//       const result =await database.query(strQuery);
//       return res.status(200).json(result.rows)
//       res.send(`
//         <h1>Products List</h1>
//         <p><span style="text-transform: uppercase; font-weight: bold;">Id:</span> <span style="text-transform: lowercase;">${result.rows[0].pdId}</span></p>
//         <p><span style="text-transform: uppercase; font-weight: bold;">Name:</span> <span style="text-transform: lowercase;">${result.rows[0].pdName}</span></p>
//         <p><span style="text-transform: uppercase; font-weight: bold;">Price:</span> <span style="text-transform: lowercase;">${result.rows[0].pdPrice}</span></p>
//       `);

//     }
//     catch(err){
//       console.log(`Database error: ${err.message}`);
//       return res.status(500).json({
//         message:err.message
//       });
//     }
//   });
// }

