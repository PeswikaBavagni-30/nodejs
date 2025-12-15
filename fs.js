//asynchronous way:non blocking
//import statement for fs module
const {readFileSync,writeFileSync} =requirw('fs')
//reading a file
const first=readFileSync('provide path','utf8')
//writing a file
console.log(first)//display the text in the file
writeFileSync('provide path','text to be wriiten')
//if file is not there creates one if already present overite 
//the result
//append
writeFileSync('provide path','text to be wriiten',{flag:'a'})
//synchronous 
const {readFile,writeFile}=require('fs')
readFile('path','utf8',(err,result)=>{
    if(err){
   console.log(err)     
    }
    return result
})