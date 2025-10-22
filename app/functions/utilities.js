import { wordListRU } from '../dict/popularWordsRUS'; //2500 words
import { lettersPositions } from './lettersPositions';
import { storeData, getRandWordFromDB } from './storeData';

export function getRandomWordSecret(mode) {
  let randomWordSecret = '';
  if (mode == 'new'){
      const randomIndex = Math.floor(Math.random() * wordListRU.length); // Generate random index
      const randomWord = wordListRU[randomIndex]; // Get random item
      

      const randomIndexLetters = Math.floor(Math.random() * lettersPositions.length); // Generate random index
      const randomItemLetters = lettersPositions[randomIndexLetters]; // Get random letters position
//      setPosition(randomItemLetters);  

      let differences = ['*', '*', '*', '*', '*' ];
  -   
        randomWord.split('').forEach((letter, index) => {
          randomItemLetters.split('').forEach((value) => {
            if (value == index) {
              differences[index] = letter
            } 
          })
        });
        
      randomWordSecret = differences.toString().replace(/[,\s]/gi, '')
      storeData('save', 'randomWord', randomWordSecret);
      
    }
    if (mode == 'repeat') {
      getRandWordFromDB()
        .then(response => {randomWordSecret = response})

    }
  return randomWordSecret;    
  }
