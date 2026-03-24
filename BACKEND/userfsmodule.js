const fs= require('fs');
const fs1=require('fs').promises

function dataWrite(){
    try{
        fs.writeFileSync('data.txt', 'YO!!!, This is program generated file ');
        // console.log("Data written successfully!")
        return("Data written successfully!")
    }catch(e){
        statusmsg="Error during written in file:"+e;
    }
    return statusmsg
}
function dataRead(){
    let statusmsg="";
    try{
        const fileData=fs.readFileSync('data.txt',{encoding:'utf-8'})
        statusmsg=fileData;
    }catch(err){
        statusmsg=err;
    }
    return statusmsg
}
function dataDelete(){
    let statusmsg;
    try{
        fs.unlinkSync('data.txt');
        statusmsg="file deleted successfully"
    }catch(e){
        statusmsg=e;
    }
    return statusmsg
}
async function readFileAsync(){
    let statusmsg="";
    try{
        const data = await fs1.readFile('student.json',{encoding:'utf-8'})
        statusmsg=data;
    }catch(err){
        statusmsg=err;
    }
    return statusmsg;
}
const obj={dataWrite,dataRead,dataDelete,readFileAsync}

module.exports=obj;