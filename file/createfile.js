let fs=require("fs")
fs.writeFile("createdbyjs.DOCX","Hello world",(err)=>{
    if(err) throw err;
    console.log("file created");
    
})
fs.readFile("dharun@JAVA.docx","utf-8",(err,data)=>{
    if(err ) throw err;
    console.log(data);
    
})

