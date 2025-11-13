// quiz_logic.js

let correctAnswer = null;
let askedIndexes = []; 

// HTMLファイルで定義した「場所」（部品）をJavaScriptで操作できるように準備する
const kamiKuElement = document.getElementById('kami-no-ku');
const choicesContainer = document.getElementById('choices-container');
const resultMessage = document.getElementById('result-message');
const nextButton = document.getElementById('next-button');


// アプリが起動したら、すぐにこの関数（処理の塊）を実行してクイズを始める
document.addEventListener('DOMContentLoaded', startQuiz); 


// 問題を生成し、画面に表示するメイン関数
function startQuiz() {
    // 【重要追加】全問を使い切ったら、既出リストをリセットする
    if (askedIndexes.length === WAKA_LIST.length) {
        askedIndexes = []; // 既出リストを空にする
        alert('全ての和歌の出題を完了しました！最初から再度出題します。');
    }
    
    resultMessage.textContent = '';
    choicesContainer.innerHTML = ''; // 選択肢ボタンを一度全て消す
    nextButton.style.display = 'none'; // 「次へ」ボタンを隠す

    // 1. 正解となる和歌をランダムに選ぶ（重複を避ける）
    let quizIndex;
    do {
        // ランダムな番号を選ぶ
        quizIndex = Math.floor(Math.random() * WAKA_LIST.length);
    } while (askedIndexes.includes(quizIndex)); // 選んだ番号が既出リストにある間は繰り返す

    // 2. 新しく選んだ番号を既出リストに追加する
    askedIndexes.push(quizIndex); 

    const correctWaka = WAKA_LIST[quizIndex];
    correctAnswer = correctWaka.shimo_no_ku; // 正解を変数に保存

    // 3. 画面に上の句を表示する
    kamiKuElement.textContent = correctWaka.kami_no_ku;

    // 4. 不正解の選択肢を含めた選択肢リストを作る
    let choices = [correctAnswer]; 
    while (choices.length < 4) {
        const wrongIndex = Math.floor(Math.random() * WAKA_LIST.length);
        const wrongChoice = WAKA_LIST[wrongIndex].shimo_no_ku;
        
        // 既にリストに入っている下の句や、正解と同じものは入れないようにチェック
        if (!choices.includes(wrongChoice)) {
            choices.push(wrongChoice);
        }
    }
    choices = shuffleArray(choices);

    // 5. 選択肢リストからボタンを作り、画面に表示する
    choices.forEach(choiceText => {
        const button = document.createElement('button');
        button.textContent = choiceText;
        button.classList.add('choice-button'); 
        button.addEventListener('click', () => checkAnswer(button, choiceText));
        choicesContainer.appendChild(button);
    });
}

// 選択肢の配列をランダムに入れ替える関数
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// 選択肢がクリックされたときに実行される関数
function checkAnswer(clickedButton, selectedAnswer) {
    // 全てのボタンをクリックできないようにする（二重クリック防止）
    Array.from(choicesContainer.children).forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === correctAnswer) {
        // 1. 正解だった場合
        resultMessage.textContent = '正解です！よくできました！';
        clickedButton.classList.add('correct'); // CSSの緑色を適用
    } else {
        // 2. 不正解だった場合
        resultMessage.textContent = '残念、不正解です。';
        clickedButton.classList.add('incorrect'); // CSSの赤色を適用
        
        // 正解のボタンを探し、緑色を適用して教える
        Array.from(choicesContainer.children).forEach(button => {
            if (button.textContent === correctAnswer) {
                button.classList.add('correct');
            }
        });
    }

    // 判定が終わったら、「次の問題へ」ボタンを表示する
    nextButton.style.display = 'block';
}

// 「次の問題へ」ボタンがクリックされたら、新しいクイズを始める
nextButton.addEventListener('click', startQuiz);