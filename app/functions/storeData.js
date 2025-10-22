import  AsyncStorage  from '@react-native-async-storage/async-storage';


export async function storeData  (mode, key, value) {
  var userWordsList = []
  var response;
  if (mode == 'save') {
    if (key.includes('random') || key.includes('api') || key.includes('aiData') ) {
      try {
        await AsyncStorage.setItem(key, value);
        console.log('Saved ', key, 'with value  ', value)
        response = true;
      } catch (error) {
        console.log('Error in storeData(save):', key,  error)
        response = false;
      }
    }

    if ( key.includes('userLevel') ) {
      let currentLevel = await AsyncStorage.getItem(key);
      if (currentLevel !== null) {
        try {
          let newLevel = parseInt(value) + parseInt(currentLevel);
          //let newLevel = JSON.stringify(temp);
          await AsyncStorage.setItem(key, newLevel.toString()); 
          response = true
          console.log('New level', newLevel )
        } catch (error) {
          console.log('Error in storeData(save):', key, error)
          response = false
        }
      } else {
        try {
          await AsyncStorage.setItem(key, value.toString()); 
          response = true;
        } catch (error) {
          console.log('Error in storeData(save):', key, error)
          response = false;
        }
      }
    }

    if (key == 'userWord') {
      //console.log(JSON.stringify( userWordsList))
      let result = await AsyncStorage.getItem(key);
      console.log(result)
      if (result) {
      

        if (!result.split(',').includes(value)) {
          userWordsList.push(result);
          userWordsList.push(value);
          console.log('OK, it is a new word', userWordsList)

          try {
            let userWordsListStr = userWordsList.toString();
            await AsyncStorage.setItem(key, userWordsListStr);
            response = true;
          } catch (error) {
            console.log('Error in storeData(save):', key, error)
            response = false;
          }

        } else {
          console.log('Fail, I have this word', userWordsList)
          response = false;
          
        }
      } else {
        userWordsList.push(value);
        try {
          let userWordsListStr = userWordsList.toString();
          await AsyncStorage.setItem(key, userWordsListStr);
          response = true
        } catch (error) {
          console.log('Error in storeData(save):', error)
          response = false;
        }
      }
    }
  }
  
  if (mode == 'remove') {
    try {
        await AsyncStorage.removeItem(key);
        console.log('Deleted ', key)

    } catch (error) {
      console.log('Error in storeData(read): ', error)
    }
  }
  
  if (mode == 'get') {
    response = await AsyncStorage.getItem(key)
  }
  return response;
}

export async function getUserCount(key) {
  let result;
    try {
      let temp = await AsyncStorage.getItem(key);
      if (temp) {
        result = temp.split(',').length;
      } else {
        result = 0;
      }

    } catch (error) {
      console.log('Error in storeData: ', error)
    }
  return result
}

export async function getRandWordFromDB() {
  let result;
    try {
      result = await AsyncStorage.getItem('randomWord');

    } catch (error) {
      console.log('Error in storeData: ', error)
    }
  return result;
}
