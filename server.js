//!step 1:import http module

let http=require("http")
let fs=require("fs")
// console.log(`http+${http}`);

// console.log(fs);


//!create server

let server=http.createServer((req,res)=>{

    //!create routing

    if(req.url=="/")
    {
        res.end("welcome to my server")

    }
    else if(req.url=="/about")
    {
        fs.readFile("about.html","utf-8",(err,data)=>{
            if(err) throw err;
            res.end(data);
        })
    }
    else if(req.url=="/home")
    {

        fs.createReadStream("home.html").pipe(res)


    }
    else if(req.url=="/contact")
    {
        fs.createReadStream("contact.html").pipe(res)
    }
    else{
        fs.createReadStream("pagenotfound.html").pipe(res)
    }
})//git



server.listen(5000,(err)=>{
    if(err) throw err;
    console.log("server is running")
    console.log(server);
    
})