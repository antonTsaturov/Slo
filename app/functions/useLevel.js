import { useState } from 'react';
import { storeData } from './storeData';

export const useLevel = () => {
  const [ userLevel, setUserLevel ] = useState(0)

  const getLevel = async () => {
    let level = await storeData('get', 'userLevel')
    level === null ? setUserLevel(0) : setUserLevel(level)
  }
  return {userLevel, getLevel };
} 