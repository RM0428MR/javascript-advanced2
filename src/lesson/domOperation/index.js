import 'animate.css';

const title = document.getElementById('title');
const button = document.getElementById('button');
const nodeCard = document.querySelector('.card-type--mocha');
const eventCard = document.querySelector('.card-type--yellow');

button.addEventListener('click', () => {
  title.classList.add('animate__hinge');

  setTimeout(() => {

    title.classList.remove('animate__hinge');


    nodeCard.classList.add('card-animation');

    eventCard.style.display = 'block';
    eventCard.classList.add('animate__fadeInUp');
  }, 2000);
});





