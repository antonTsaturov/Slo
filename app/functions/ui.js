import { useState } from 'react';


export const useAlert = () => {

  const [alertMessage, setAlertMessage] = useState('');

  const getAlert = (text) => {
    console.log('This is Alert', text)
    setAlertMessage(text)
    setTimeout(() => {
      setAlertMessage(' ')
    }, 1500)
  }
  return { alertMessage, getAlert };
}