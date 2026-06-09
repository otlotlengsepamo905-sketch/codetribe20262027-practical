// output :1 ,2, 3 ,4 ,5 ,6,7,8,9,10,11,12,13,14,15
let number = 15;
let i = 1;
while (i <= 15) {
  if (i % 2 === 0) {
    console.log(i + "even");
  }
  i = i + 1;
}

for (let i = 0; i <= 10; i++) {
  console.log(i);
  //output: 3 6
}
if (i === 3 || i === 6) {
  console.log(i);
} 

//ouput 1,2,3,4,5,6,7,8,9,10
for (let row = 10; row >= 2; row--) {
  let line = "";
  for (let col = 10; col >= 1; col--) {
    line = line + col + "";
  }
  console.log(line);
}
