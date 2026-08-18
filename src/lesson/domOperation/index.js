import 'animate.css';

// ここにコードを書きながら確認しましょう！
// const title = document.getElementById('title');

// console.log(title);

// const button = document.querySelector('.button');

// console.log(button);

// const list = document.querySelectorAll('.card-type--mocha .menu li');

// console.log(list);

// const title = document.getElementById('title');
// const button = document.getElementById('button');
// const nodeCard = document.querySelector('.card-type--mocha');
// const eventCard = document.querySelector('.card-type--yellow');
// // 取得したbutton要素を対象の要素に設定
// button.addEventListener('click', () => {
//     title.classList.add('animate__hinge')
//     setTimeout(() => {
//         title.classList.remove('animate__hinge');
//     }, 2000);
// });


const title = document.getElementById('title');
const button = document.getElementById('button');
const nodeCard = document.querySelector('.card-type--mocha');
const eventCard = document.querySelector('.card-type--yellow');

button.addEventListener('click', () => {
  title.classList.add('animate__hinge');

  setTimeout(() => {
    // タイトルを削除
    title.classList.remove('animate__hinge');

    // ここをトリガーにする
    nodeCard.classList.add('card-animation');

    eventCard.style.display = 'block';
    eventCard.classList.add('animate__fadeInUp');
  }, 2000);
});








// ↑ 練習問題はここまで書いてきたコードに追記する形で実装してください。 ↑
