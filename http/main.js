
const http =require("node:http")
const fs =require("node:fs/promises");
const path =require("node:path");
const { write } = require("node:fs");
const port=3000
 const sourceuser=path.resolve("user.json")

 async function readfile() {
    const data= await fs.readFile(sourceuser,"utf-8");
  return JSON.parse(data);

    
    
 }
 async function writefile(users) {
    const data = await fs.writeFile(sourceuser,JSON.stringify(users)).catch((err)=>{
        console.log(err);
        
    });
    
    
 }

 
const server = http.createServer(async (req,res)=>{
    const {url,method}=req;
 console.log({url , method});
    if(url==="/user"&& method==="GET"){
            const users = await readfile();


      res.writeHead(200,{"content-type":"application/JSON"})
      res.write(JSON.stringify("success"))
res.end(JSON.stringify(users));


    }
    



     else if(url.startsWith("/user/")&& method==="GET"){
                const id = Number(url.split("/")[2]);
            const users = await readfile();

                const find=users.find(user=>user.id===id)
                if(!find){
                      res.writeHead(404,{"content-type":"application/JSON"})
                    res.write(JSON.stringify("not found user"))
                     return res.end();

                }



      res.writeHead(200,{"content-type":"application/JSON"})
      res.write(JSON.stringify("find"))
res.end(JSON.stringify(find));


    }

    
    else if(url==="/user"&& method==="POST")
    {
        let body =""

        req.on("data",(chunck)=>{
            body+=chunck;

        })
req.on("end",async()=>
{
    const users= await readfile()
console.log(users);

const {name,age,email}=JSON.parse(body)
const emailexit= users.find((user)=>user.email===email)
if (emailexit) {

    res.writeHead(409,{"content-type":"application/JSON"})
      res.write(JSON.stringify("email alredy found"))
res.end();
   return;
}
const user={id:users[users.length-1].id+1,name,age,email}
users.push(user);
console.log({user});
 await writefile(users)

 res.writeHead(201,{"content-type":"application/JSON"})
      res.write(JSON.stringify("done"))
res.end();

}

)
    }else if (url.startsWith("/user/")&& method==="PATCH"){
        const id = Number(url.split("/")[2]);
        let body="";
        req.on("data",(chunck)=>{
            body+=chunck
        })
        req.on("end",async()=>{
            try{
                const update=JSON.parse(body);
                const users=await readfile();

                const find=users.findIndex(user=>user.id===id)
                if (find===-1) {
                    res.writeHead(404,{"content-type":"application/JSON"})
                    res.write(JSON.stringify("not found user"))
                     return res.end();
                     

                }
                        const allowedFields = ["name", "age", "email"];
                        for (const key of Object.keys(update)) {
                            if (!allowedFields.includes(key)) {
                                  res.writeHead(400,{"content-type":"application/JSON"})
                                return res.end(JSON.stringify({ message: "Invalid field" }));
                                

                                
                            }
                        }
                            Object.assign(users[find], update);
                            await writefile(users);     
                            res.writeHead(200,{"content-type":"application/JSON"})
                   res.end(JSON.stringify({
                message: "User updated successfully",
                user: users[find]
            }));

            
           


        }catch(err){
            res.writeHead(400, { "content-type": "application/json" });
            res.end(JSON.stringify({ message: "Invalid JSON" }));
        }
    })



    }else if (url.startsWith("/user/")&& method==="DELETE"){
        const id = Number(url.split("/")[2]);

     const users = await readfile();
        const find=users.findIndex(users=>users.id===id)
        if (find===-1) {
             res.writeHead(404,{"content-type":"application/JSON"})
                    res.write(JSON.stringify("not found user"))
                     return res.end();
            
        } 
        users.splice(find,1)
         await writefile(users);
         res.writeHead(200,{"content-type":"application/JSON"})
                    res.write(JSON.stringify("deleted user "))
                     return res.end();


    }
    
    
    
    else{
         res.writeHead(404,{"content-type":"application/JSON"})
      res.write(JSON.stringify({message :"not found"}))
res.end();

    }


} )




server.listen(port,()=>{
    console.log(`serveris runing ${port}`);
})

// https://www.postman.com/satellite-technologist-50911513-s-team/workspace/users/collection/42582881-e569ca19-de90-4b87-ac2b-20c7ee4ffe9f?action=share&creator=42582881