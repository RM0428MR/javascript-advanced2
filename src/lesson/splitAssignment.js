// ここにコードを書きながら確認しましょう！












// 練習問題
// 問題 1
function arrayFn(arg) {
  return ['jQuery', 'Vue', arg];
}
const  [, , JS] = arrayFn("JavaScript");
console.log(JS);

// 問題 2
// function objectFn({name}) {
//   console.log(name);
// }

// const argObject = {
//   name: 'Gizumo',
//   place: 'Shibuya',
// };

// objectFn(argObject);

function objectFn() {
  const{name}=argObject
  console.log();
}

const argObject = {
  name: 'Gizumo',
  place: 'Shibuya',
};

objectFn(argObject);
