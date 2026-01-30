const user = { name: "Ali" };
const details = { age: 22, city: "Delhi" };

const fullUser = { ...user, ...details };
console.log(fullUser); 