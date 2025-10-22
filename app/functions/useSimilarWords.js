import { useState } from 'react';
//import { wordListRU } from './Wordlist'; //6000 words
import { wordListRU } from '../dict/popularWordsRUS'; //2500 words

export const useSimilarWords = () => {
  const [ similarWords, setSimilarWords ] = useState('')
  const [ countTotal, setCountTotal ] = useState('')
  
  const getSimilarWords = (word) => {
    if (word.length == 5) {
      let regex = word.toString().replace(/[*]/gi, '.');
      let targetList = wordListRU.filter((word) => word.match(regex))
      console.log(targetList);
      setSimilarWords(targetList)
      getCountTotal(targetList)
    } else {
      //console.log('empty')
    }
  }
  
  const getCountTotal = (list) => {
    if ( list) {
      if (list.length > 3) {
        setCountTotal(3)
      } else {
        setCountTotal(list.length)
      }
    }
  }

  
  return { similarWords, getSimilarWords, countTotal, getCountTotal };
}