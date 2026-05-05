const responsePrototype = {
    status:200,
    success:true
}

let res1 = Object.create(responsePrototype);
res1.message = "login success";
let res2 = Object.create(responsePrototype);
res2.message = "account created";

console.log(res1.status);
console.log(res2);

