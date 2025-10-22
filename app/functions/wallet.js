import  AsyncStorage  from '@react-native-async-storage/async-storage';


async function requestDB(key, value) {
  let result;
  if (value) {
    try {
      result = await AsyncStorage.setItem(key, value.toString());
      console.log ('Was updated: ', key, ': ', value )
    } catch (error) {
      console.log('Error. Key', key, 'value: ', value, error)
    }
  } else {
    try {
      result = await AsyncStorage.getItem(key );
      //console.log ( result )
    } catch (error) {
      console.log('Error.', error)
    }
  }
  return result;
}

export async function userCoinsBalance(mode, sum) {
  var result;
    var currentBalance = await requestDB('coinsBalance')
      currentBalance == null ? currentBalance = 0: currentBalance
    
      if (mode == '+') {
        let newSum = parseInt(currentBalance) + parseInt(sum);
        requestDB('coinsBalance', newSum)
        result = newSum;
        console.log('Credit ', newSum)
      }
      if (mode == '-') {
        if (currentBalance > sum) {
          let newDif = parseInt(currentBalance) - parseInt(sum);
          requestDB('coinsBalance', newDif);
          result = newDif;
          console.log('Holded ', newDif)
        }
        if (currentBalance <= sum) {
          requestDB('coinsBalance', '0');
          result = 0;
          console.log('Holded all, balance zero')
        }
      }

    if (mode == 'check') {
        result = currentBalance;
    }
  return result;
}

// export async function getCoinsBalance() {
//   let result;
//     try {
//       result = await AsyncStorage.getItem('coinsBalance' );
//       //console.log ( result )
//     } catch (error) {
//       console.log('Error.', error)
//     }
//   return result;
// }