// function sum(num1,num2){
//     return num1 + num2;
// }

// module.exports = sum;
async function getServerData(){
    const servletData = await fetch('https://fakestoreapi.com/products');
    const jsondata= await servletData.json();
    console.log(jsondata)
    return jsondata;
}
module.exports = getServerData;