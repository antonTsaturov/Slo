import { storeData } from './storeData';


var targetWord = "";

async function  updateToken(now) {
	let response = await fetch('https://functions.yandexcloud.net/d4e5hi3e99d0g7esbpog')
  if (!response.ok) {
    const message = `Error in fetchData: ${response.status}`;
    throw new Error(message);
  }
  let newToken = await response.json();
	await storeData('save', 'apiKey', newToken.access_token)
	await storeData('save', 'apiKeyExp', (parseInt(now) + 21600).toString())
  console.log('function  updateToken: Token updated')
  return 'Token updated';
}

export async function yaGPTRequest(word) {
	var aiTip;
	targetWord = word; 												//Need for fethData can write word and meaning in sessionStorage
    let query = {
      "modelUri": "gpt://b1g3jul4bmv1tqi1gt7c/yandexgpt",
      "completionOptions": {
        "stream": false,
        "temperature": 0.6,
        "maxTokens": "50",
        "reasoningOptions": {
          "mode": "DISABLED"
        }
      },
      "messages": [
        {
        "role": "system",
        "text": "Загадай мне слово одним предложением. Не задавай вопросов. Начни с 'это слово означает'"//"Дай кратко значение слова."
        },
        {
        "role": "user",
        "text": word
        }
      ]
    }

    const now = Math.floor(Date.now()/1000)
    
    let apiKey = await storeData('get', 'apiKey')
    let apiKeyExp = await storeData('get', 'apiKeyExp')
    if (!apiKey && !apiKeyExp || apiKeyExp < now ) { 			//Get new token if user is new or token  older 6 hours
      let result = await updateToken(now)
      let apiKey = await storeData('get', 'apiKey')
      aiTip = await fetchData(apiKey, query);
      
      
    } else {													                  //Get token from localStorage
      let apiKey = await storeData('get', 'apiKey')
      aiTip = await fetchData(apiKey, query);
      
      
    }
    aiData('save', word, aiTip )
  return aiTip;
}



async function fetchData(token, query) {
  const response = await fetch("https://d5d1f1h0dfikto6mavaa.laqt4bj7.apigw.yandexcloud.net/gpt", {
		body: JSON.stringify(query),
		headers: { 
			'Content-Type': 'application/json',
			'Authorization': 'Bearer ' + token //`Bearer ${apiKey}`
		},
		method: 'POST'
  })
  if (!response.ok) {
    const message = `Error in fetchData: ${response.status}`;
    throw new Error(message);
  }
  const aiTip = await response.json();
  return aiTip.result.alternatives[0].message.text
}
// fetchData().catch(error => {
//   console.log(error.message);
// });

export async function aiData(mode, tippedWord, tip) {
  var aiDataParsed = '';
  if (mode == 'save') {
    let aiData = Object.create(null)
    aiData[tippedWord] = tip;
    let aiDataJson = JSON.stringify(aiData);

    await storeData('save', 'aiData', aiDataJson)
  }
  if (mode == 'get') {
    let aiData = await storeData('get', 'aiData')
     aiDataParsed = JSON.parse(aiData)
  }
  return aiDataParsed;
//  console.log(Object.values(parsed).toString())  
}