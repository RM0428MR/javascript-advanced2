import axios from "axios";
import { createErrorElement, createElements } from "./createElement.js";

window.addEventListener("DOMContentLoaded", () => {
  const formElement = document.forms["search-form"];

  formElement.addEventListener("submit", (event) => {
    event.preventDefault();

    const characterElement = document.getElementById("character");
    const messageElement = document.getElementById("error-message");
    const pictureBookId = formElement.elements["id"].value;

    // ↓ 追加 ↓
    // 表示の初期化
    if (messageElement !== null) messageElement.remove();
    while (characterElement.lastChild) {
      characterElement.removeChild(characterElement.lastChild);
    }
    // ↑ 追加 ↑

    axios
      .get(`https://pokeapi.co/api/v2/pokemon/${pictureBookId}`)
      .then(({ data }) => {
        // API通信が成功した時の処理

        // ↓ 変更 ↓
        // ポケモンの画像url
        const imgPath = data.sprites.other["official-artwork"].front_default;
        // 日本語訳のリクエスト先url
        const jaRequestUrl = data.species.url;
        // ↑ 変更 ↑
        axios
          .get(jaRequestUrl)
          .then(({ data }) => {
            // ポケモン名の日本語訳
            const characterName = data.names[0].name;

            //取得したポケモンの情報をもとに表示するHTML要素を作成
            const imgElement = `<img src="${imgPath}" width="475" height="475" alt="" class="character__img">`;
            const nameElement = `<p class="character__name">${characterName}</p>`;
            const fragment = createElements(imgElement + nameElement);
            // ↓ 追加 ↓
            // 作成したHTML要素をDOMに反映
            characterElement.appendChild(fragment);
            // ↑ 追加 ↑
          })
          .catch(() => {
            // ↓ 追加 ↓
            // リクエストに失敗した場合はエラーメッセージを表示
            formElement.after(
              createErrorElement(
                "エラーが発生しました。時間をおいて再度お試しください。",
              ),
            );
          });
      })
      .catch((error) => {
        // API通信が失敗した時の処理
        switch (error.response && error.response.status) {
          case 404:
            formElement.after(createErrorElement(error.message));
            break;
          default:
            formElement.after(
              createErrorElement(
                "エラーが発生しました。時間をおいて再度お試しください。",
              ),
            );
            break;
        }
      });
  });
});

// window.addEventListener("DOMContentLoaded", () => {
//   const formElement = document.forms["search-form"];
//   formElement.addEventListener("submit", (event) => {
//     event.preventDefault();
//     const characterElement = document.getElementById("character");
//     const messageElement = document.getElementById("error-message");
//     const pictureBookId = formElement.elements["id"].value;

//     axios.get(`https://pokeapi.co/api/v2/pokemon/${pictureBookId}`).then(({data}) => {
//         const imgPath = data.sprites.other["official-artwork"].front_default;
//         const jaRequestUrl = data.species.url;
//     }).catch(error => {

//       });

//     axios.get(jaRequestUrl).then(({ data }) => {
//           const characterName = data.names[0].name;

//           const imgElement = `<img src="${imgPath}" width="475" height="475" alt="" class="character__img">`;
//           const nameElement = `<p class="character__name">${characterName}</p>`;
//           const fragment = createElements(imgElement + nameElement);

//           characterElement.appendChild(fragment);
//         });
//       }).catch((error) => {
//         switch (error.response && error.response.status) {
//           case 404:
//             formElement.after(createErrorElement(error.message));
//             break;
//           default:
//             formElement.after(
//               createErrorElement(
//                 "エラーが発生しました。時間をおいて再度お試しください。",
//               ),
//             );
//             break;
//         }
//       });
//   });
// });
