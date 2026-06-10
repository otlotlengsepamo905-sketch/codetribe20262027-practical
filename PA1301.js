// error handling
//handle division by zero error
function divide(a, b) {
  if (b === 0) {
    throw new error("division by zero is not allow");
  }
  return a / b;
}
try {
  console.log(10, 0);
  let num = 5 / 0;
  console.log(num.toUppercase());
} catch (error) {
  console.error("an error occurred:", error.message);
}
let user = {
    name:"tlotli",   
    age:20
}