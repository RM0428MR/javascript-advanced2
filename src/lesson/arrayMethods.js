// ここにコードを書きながら確認しましょう！


const array1 = [1, 2, 3, 4, 5];

array1.forEach(array => console.log(array));








// 練習問題
// 問題 1
const array = [
  {
    tag: 'p',
    className: 'hoge',
  },
  {
    tag: 'div',
    className: 'fuga',
  },
  {
    tag: 'h1',
    className: 'piyo',
  },
];

const NewArray = array.map(val => ({
  ...val,
  className: `c-${val.className}`,
}));
console.log(NewArray);