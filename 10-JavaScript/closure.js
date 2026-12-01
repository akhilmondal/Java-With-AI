function outer(){
    let name ="Akhil";

    function inner(){
        console.log(name);
    }
    return inner;
}

const result = outer();

result();



//Data Leak DUe to closure
let data;
function createData(){
    let dataPool = new Array(100000).fill("Akhil");

    data = function(){
        console.log(dataPool[0]);
    }
}

createData();
data();
data = null;

