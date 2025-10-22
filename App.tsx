import React, { useCallback, useState, useEffect, useRef } from 'react';
import {
	Text,
	StyleSheet,
	View,
	TextInput,
	TouchableOpacity,
	Modal,
	Pressable,
	Image,
	Animated,
	Appearance,
	KeyboardAvoidingView,
  ActivityIndicator,
  Button,
  Linking,
	ScrollView,
	ToastAndroid,
} from 'react-native';
import Snackbar from "react-native-snackbar"
import InAppBrowser from "react-native-inappbrowser-reborn";

import RustoreReviewClient from 'react-native-rustore-review';
import { MobileAds } from 'yandex-mobile-ads';

//Yokassa
import { YooCheckout, ICreatePayment } from '@a2seven/yoo-checkout';
import 'react-native-get-random-values'; //Need for uuid corect working
import { v4 as uuidv4 } from 'uuid';

import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from '.app/function/navigationService';

import { useAlert } from './app/functions/ui';
import { useSimilarWords } from './app/functions/useSimilarWords';
import { useLevel } from './app/functions/useLevel'

import { storeData, getUserCount, getRandWordFromDB } from './app/functions/storeData';
import { getRandomWordSecret } from './app/functions/utilities';
import { userCoinsBalance } from './app/functions/wallet';
import { yaGPTRequest, aiData } from './app/functions/aiTools';
import { startShake } from './app/functions/shakeAnimationUtils';

import ShakeAnimation from './app/components/ShakeAnimation';
import RewardAdBtn from './app/ads/screens/ads/rewarded';

//Screens
import PdfScreen from './app/screen/pdf';
import AboutScreen from './app/screen/about';

//Styles
import StylesR from './app/stylesr';
import Styles from './app/styles';
import StylesModal from './app/stylesmodal';

var userWord = [];
var randomWord = '';

const stylesR = StylesR;
const styles = Styles;
const stylesModal = StylesModal;

// shop is activeated !!!
//const checkout = new YooCheckout({ shopId: '1076271', secretKey: 'test_kapxyaWGSPmiPcU8jLWNEMjKBhy1doCPNQcUOhYKGd8' });
const checkout = new YooCheckout({ shopId: '1047264', secretKey: 'live_Pp0H3fpBtt-Zybya_JxmmmItwYQQlc5p-JxEDRievRU' });

const linking = {
	enabled: 'auto' /* Automatically generate paths for all screens */,
	prefixes: [
		'myapp://'
	],
};

const RootStack = createNativeStackNavigator({
  initialRouteName: 'Menu', //Menu
	screenOptions: {
		headerLeft: () => (
			<Pressable
				onPress={() => Linking.openURL('myapp://homescreen')}>
				<Image
					style={{ width: 40, height: 40 }}
					source={require('./app/assets/back.png')}/>
			</Pressable>
		),
		headerShadowVisible: false,
    headerStyle: {
      backgroundColor: '#f0f0f0',
    },
		headerTitleAlign: 'center',
    headerTitleStyle: {
			fontSize: 25,
			fontFamily: 'BubbleSansRegular',
    },
  },
  screens: {
    Menu: {
      screen: HomeScreen,
			linking: {
        path: 'homescreen',
      },
      options: {
        title: 'Меню',
				headerBackVisible: false,
				headerLeft: ()=> null,
      },
    },
    Play: {
      screen: PlayScreen,
			linking: {
        path: 'playscreen',
      },
      options: {
        title: 'Сло**',
				headerRight: () => (
						<RewardAdBtn />
				),
      },
    },
    About: {
      screen: AboutScreen,
      options: {
        title: 'Правила',
      },
    },
    Review: {
      screen: ReviewScreen,
      options: {
        title: 'О приложении',
      },
    },

		Purchase: {
      screen: YokassaScreen,
			linking: {
				path: 'purchase',
			},
      options: {
        title: 'Покупки',
      },
    },

		Pdf: {
      screen: PdfScreen,
      options: {
        title: 'Публичная оферта',
      },
    },
  },
});

const Navigation = createStaticNavigation(RootStack);

function HomeScreen() {
  const navigation = useNavigation();
	const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

	const homeButtons = [
		{ buttonId: 'Play', title:'Играть в СЛО**' },
		{ buttonId: 'About', title:'Правила' },
		{ buttonId: 'Review', title:'О приложении' },
		{ buttonId: 'Purchase', title:'Купить монеты' },
	];

  return (
    <View style={ styles.home }>
			{homeButtons.map((button) => (
	      <TouchableOpacity
					key={ button.buttonId }
	        style={ styles.menuButton }
	        onPress={() => { navigation.navigate(button.buttonId) }}>
	        <Text style={ styles.textButton }>{ button.title }</Text>
				</TouchableOpacity>
			))}
    </View>
  );
}

function PlayScreen() {

  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const { similarWords, getSimilarWords, countTotal, getCountTotal } = useSimilarWords();
  const { alertMessage, getAlert } = useAlert('');
  const { userLevel, getLevel } = useLevel(0);

  const [openLetter0, setOpenLetter0] = useState('');
  const [openLetter1, setOpenLetter1] = useState('');
  const [openLetter2, setOpenLetter2] = useState('');
  const [openLetter3, setOpenLetter3] = useState('');
  const [openLetter4, setOpenLetter4] = useState('');

	const [userWord, setUserWord] = useState('');
	const [letter0, setLetter0] = useState('');
	const [letter1, setLetter1] = useState('');
	const [letter2, setLetter2] = useState('');
	const [letter3, setLetter3] = useState('');
	const [letter4, setLetter4] = useState('');

  const [userCount, setUserCount] = useState(0);
  const [coinsBalance, setCoinsBalanse] = useState();
  const [inputColor, setInputColor] = useState('default');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleAI, setModalVisibleAI] = useState(false);

  const [modalMessage, setModalMessage] = useState('');
  const colorScheme = Appearance.getColorScheme();

	const mainInput = useRef(null);

  useEffect(() => {
    //storeData('remove', 'userWord')
    getLevel()
    userCoinsBalance('check')
      .then(res => setCoinsBalanse(res))
    getRandWordFromDB()
       .then(response => {
         if (response) {
           //console.log(response)
           randomWord = response
         } else {
           randomWord = getRandomWordSecret('new')
         }
       })
       .then (() => {
          putOpenLetters(randomWord);
          getSimilarWords(randomWord);
          getUserCount('userWord')
            .then(response => { setUserCount(response) })
       })
  },[])

  const putOpenLetters = () => {
    //console.log(randomWord)
    setOpenLetter0(Object.values(randomWord)[0]);
    setOpenLetter1(Object.values(randomWord)[1]);
    setOpenLetter2(Object.values(randomWord)[2]);
    setOpenLetter3(Object.values(randomWord)[3]);
    setOpenLetter4(Object.values(randomWord)[4]);
  };

  //Make and process user word
  const   handleInputChange =  async (userWord) => {
    if (userWord.length == 5) {
      let targetWord = userWord.toLowerCase();
      if (similarWords.includes(targetWord)) {
        storeData('save', 'userWord', targetWord) //Save user word in storage
          .then(response => {
            if (response == true) {               //Word is new, OK
              if (userCount != countTotal) {
                setInputColor('success')

                userCoinsBalance('+', 2)
                  .then(res => {
                    setCoinsBalanse(res)
                  })
                startShake(shakeAnimation)

                getUserCount('userWord')                  //Update counter
                  .then(response => { setUserCount(response)
                    console.log(response, countTotal)
                    let check;
                    response >= countTotal ? check = true : check = false; //is all words guessed?
                    if (check == true) {
                      storeData('save', 'userLevel', 1);
                      //console.log('All guessed!');
                      storeData('remove', 'userWord');
                      setModalMessage('Все слова угаданы!')
                      setModalVisible(true);
                      storeData('remove', 'randomWord');
                      storeData('remove', 'aiData');
                    }
                  })

                setTimeout(() => {
                  setInputColor('default');
                  getRandomWordSecret('repeat');
									setUserWord('');
                  cleanUserWordInput();
                }, 1500)

              }

            } else {                                  //Word repeated
              setInputColor('fail');
              getAlert('Это слово уже было')

              setTimeout(() => {
                setInputColor('default');
                getRandomWordSecret('repeat');
								setUserWord('');
                cleanUserWordInput();
              }, 1500)
            }
          })
      } else {                                    //Wrong word
        setInputColor('fail');

        setTimeout(() => {
          setInputColor('default');
          getRandomWordSecret('repeat');
					setUserWord('');
          cleanUserWordInput();
        }, 1500)
      }
    }
  };

  //Clear user word
	const cleanUserWordInput = () => {
    setLetter0('')
    setLetter1('')
    setLetter2('')
    setLetter3('')
    setLetter4('')
  };

  return (
    <View style={{backgroundColor:'#f0f0f0'}}>
      <View style={styles.containerInfo}>
        <Text style={styles.count}>
          {userCount} : {countTotal}
        </Text>
        <View >

          <View style={{flexDirection: 'row'}}>
            <Text style={styles.coins}>
              {coinsBalance}
            </Text>

            <View >
              <ShakeAnimation shakeAnimation={shakeAnimation} />
            </View>
          </View>

          <View style={{flexDirection: 'row'}}>
            <Text style={styles.level}>
              {userLevel}
            </Text>

            <Image
              style={styles.levelIcon}
              source={require('./app/assets/level.png')}
            />
          </View>
        </View>
      </View>

    <KeyboardAvoidingView
      behavior='position'
      keyboardVerticalOffset={30}
      >

      <View style={styles.container} textAlign={'center'} class='front'>
        <TextInput
            style={[
              styles.square,
              inputColor == 'default' && styles.squareDefault,               //Default style (yellow square if field is empty)
              letter0 && styles.squareHaveText,         //Remove transperent if fielh have symbol
              inputColor == 'success' && styles.squareSuccess,   //Green if guessed right
              inputColor == 'fail' && styles.squareFail,         //Red if guessed wrong
              ]}
            maxLength={1}
            value={letter0}
						onFocus={() => mainInput.current.focus()}
          />
        <TextInput
            style={[
              styles.square,
              inputColor == 'default' && styles.squareDefault,
              letter1 && styles.squareHaveText,
              inputColor == 'success' && styles.squareSuccess,
              inputColor == 'fail' && styles.squareFail,
              ]}
            maxLength={1}
            value={letter1}
						onFocus={() => mainInput.current.focus()}
          />
        <TextInput
            style={[
              styles.square,
              inputColor == 'default' && styles.squareDefault,
              letter2 && styles.squareHaveText,
              inputColor == 'success' && styles.squareSuccess,
              inputColor == 'fail' && styles.squareFail,
              ]}
            maxLength={1}
            value={letter2}
						onFocus={() => mainInput.current.focus()}
          />
        <TextInput
            style={[
              styles.square,
              inputColor == 'default' && styles.squareDefault,
              letter3 && styles.squareHaveText,
              inputColor == 'success' && styles.squareSuccess,
              inputColor == 'fail' && styles.squareFail,
              ]}
            maxLength={1}
            value={letter3}
						onFocus={() => mainInput.current.focus()}
          />
        <TextInput
            style={[
              styles.square,
              inputColor == 'default' && styles.squareDefault,
              letter4 && styles.squareHaveText,
              inputColor == 'success' && styles.squareSuccess,
              inputColor == 'fail' && styles.squareFail,
              ]}
            maxLength={1}
            value={letter4}
						onFocus={() => mainInput.current.focus()}
          />
      </View>

      <Text style={styles.alert}  > {alertMessage} </Text>

      <View style={styles.containerBack} textAlign={'center'} class='back'>
        <TextInput
          style={styles.squareBack}
          maxLength={1}
          value={openLetter0}
        />
        <TextInput
          style={styles.squareBack}
          maxLength={1}
          value={openLetter1}
        />
        <TextInput
          style={styles.squareBack}
          maxLength={1}
          value={openLetter2}
        />
        <TextInput
          style={styles.squareBack}
          maxLength={1}
          value={openLetter3}
        />
        <TextInput
          style={styles.squareBack}
          maxLength={1}
          value={openLetter4}
        />
      </View>

      <View style={styles.buttonsContainer} >
        <TouchableOpacity
          style={styles.button}
          title="ASK AI"
          onPress={ async () => {
            userCoinsBalance('check')
              .then (async balance =>  {
                let aiDataObj = await aiData('get', 'aiData' )
                if (aiDataObj === null) {
                  if (balance >= 49) {
                    let userWords = storeData('get', 'userWord') //Filter
                    let similarWordsFiltered = []
                    console.log(userWords.length)
                    if (userWords.length == undefined) {
                      similarWordsFiltered = similarWords
                      console.log('ff', similarWordsFiltered)
                    } else {
                      similarWordsFiltered = similarWords.split(',').filter(x => !userWords.includes(x));
                    }

                    let randomIndex = Math.floor(Math.random() * similarWordsFiltered.length);
                    let randomSimilar = similarWordsFiltered[randomIndex];
                    yaGPTRequest(randomSimilar)
                      .then(res => setModalMessage(res))
                      .then(() => setModalVisibleAI(true))
                      .then(() => userCoinsBalance('-', 49)
                        .then(res => setCoinsBalanse(res))
                      );

                  } else {
                    getAlert('Недостаточно монет')

                  }
                } else { //aiData is exist
                  let userWords = await storeData('get', 'userWord')
                    if(userWords !== null) {
                      let tippedWord = Object.keys(aiDataObj);
                      let isTipped = userWords.includes(tippedWord);
                      if (isTipped) { //User inputed word from tip
                        let randomIndex = Math.floor(Math.random() * similarWords.length);
                        let randomSimilar = similarWords[randomIndex];
                        yaGPTRequest(randomSimilar)
                          .then(res => setModalMessage(res))
                          .then(() => setModalVisibleAI(true))
                          .then(() => userCoinsBalance('-', 49)
                            .then(res => setCoinsBalanse(res))
                          );
                      } else { //User not inputed word from tip
                        let tippedData = Object.values(aiDataObj);
                        setModalMessage(tippedData);
                        setModalVisibleAI(true)

                      }

                    } else { //User not inputed any words
                        let tippedData = Object.values(aiDataObj);
                        setModalMessage(tippedData);
                        setModalVisibleAI(true)
                    }
                }
              })
          }}
        >
          <Text style={styles.textButton}>СПРОСИТЬ ИИ</Text>
        </TouchableOpacity>


        <TouchableOpacity
          style={styles.button}
          title="Next Word"
          onPress={ () => {

            userCoinsBalance('check')
              .then(balance => {
                if (balance >= 6) {
                  userCoinsBalance('-', 6)
                    .then(res => {
                      setCoinsBalanse(res)
                    })
                }
                randomWord = getRandomWordSecret('new')
                putOpenLetters(randomWord)
                getSimilarWords(randomWord)
								setUserWord('');
                cleanUserWordInput();
                storeData('remove', 'userWord')         //This will reset user word count
                storeData('remove', 'aiData');

                getUserCount('userWord')
                  .then(response => {
                    setUserCount(response)
                  })
              })
          }}
        >
          <Text style={styles.textButton}>ПРОПУСТИТЬ</Text>
        </TouchableOpacity>
      </View>

			<TextInput
        ref={mainInput}
        style={styles.hidInput}
        value={userWord}
        onChangeText={(text) => {
          setUserWord(text)
          setLetter0(text[0])
          setLetter1(text[1])
          setLetter2(text[2])
          setLetter3(text[3])
          setLetter4(text[4])

          handleInputChange(text)
        }}
        onKeyPress={(event) =>{
          if (event.nativeEvent.key == 'Backspace') {
            userWord.length == 1 ? setLetter0('') :
            userWord.length == 2 ? setLetter1('') :
            userWord.length == 3 ? setLetter2('') :
            userWord.length == 4 ? setLetter3('') :
            userWord.length == 5 ? setLetter4('') : preventDefault() ;
          }
        }}
        maxLength={5}
        autoCapitalize={'characters'}
      />


    </KeyboardAvoidingView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={stylesModal.centeredView}>
          <View style={stylesModal.modalView}>

            <Text style={stylesModal.modalText}>
              {modalMessage}
            </Text>

            <Pressable
              style={[stylesModal.button, stylesModal.buttonClose]}
              onPress={() => {
                setModalVisible(!modalVisible)
                randomWord = getRandomWordSecret('new')
                putOpenLetters(randomWord);
                getSimilarWords(randomWord);
                setUserCount(0);
                setModalMessage('');
                getLevel('');

              }}>
              <Text style={stylesModal.textStyle}>ПРОДОЛЖИТЬ</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisibleAI}
        onRequestClose={() => {
          setModalVisibleAI(!modalVisibleAI);
        }}>
        <View style={stylesModal.centeredView}>
          <View style={stylesModal.modalView}>
						<Image
							style={styles.tipIcon}
							source={require('./app/assets/brain.png')}
							/>
            <Text style={stylesModal.modalText}>
              {modalMessage}
            </Text>

            <Pressable
              style={[stylesModal.button, stylesModal.buttonClose]}
              onPress={() => {
                setModalVisibleAI(!modalVisibleAI)
              }}>
              <Text style={stylesModal.textStyle}>Закрыть</Text>
            </Pressable>
          </View>
        </View>
      </Modal>


    </View>
  );
}

function ReviewScreen() {
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    RustoreReviewClient.init();
  }, []);


  const requestReviewFLow = async () => {
    try {
      const isRequested = await RustoreReviewClient.requestReviewFlow();
      if (isRequested) {
        await RustoreReviewClient.launchReviewFlow();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const launchReviewFLow = async () => {
    setLoading(true);
    try {
      await RustoreReviewClient.launchReviewFlow();
      showSnackBar("launchReviewFlow Success")
    } catch (err) {
      setError(JSON.stringify(err));
      showSnackBar("launchReviewFlow Error")
    } finally {
      setLoading(false);
    }
  };

  const handlePress = (async (url: string) => {
    const isSupported = await Linking.canOpenURL(url);
    if (isSupported) {
      await Linking.openURL(url);
    } else {
      showSnackBar("Don't know how to open URL (RuStore is probably not installed)")
    }
  });

  if (isLoading) {
    return (
      <View>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text>{error}</Text>
      </View>
    );
  }


  return (

    <View style={stylesR.container}>
			<ScrollView>
				<Text style={stylesR.text}>{'\t'}Версия 1.2.
				{'\n'}{'\u2022 '}Добавлена возможность покупки дополнительных монет.
				{'\n'}{'\u2022 '}Оптимизирован основной код игры.
				{'\n'}{'\u2022 '}Визуальные улучшения.
				</Text>

	      <Text style={stylesR.text}>{'\t'}Версия 1.1.
				{'\n'}{'\u2022 '}Добавлена возможность оставлять отзывы.
				{'\n'}{'\u2022 '}Добавлена возможность просмотра рекламы за вознаграждение.
				Для просмотра - нажмите на иконку монет. Для обновления баланса необходимо выйти в меню и снова вернуться в игру.
				</Text>
			</ScrollView>

      <View style={{marginBottom:20}}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={requestReviewFLow}
          title="Оставить отзыв"
        >
          <Text style={styles.textButton}>Оставить отзыв</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          title='Открыть в RuStore'
          onPress={() => handlePress("rustore://apps.rustore.ru/app/com.slo")}
        >
          <Text style={styles.textButton}>Открыть в RuStore</Text>
        </TouchableOpacity>
      </View>

    </View>
  );


  const showSnackBar = (text: string) => {
    Snackbar.show({
      text: text,
      duration: Snackbar.LENGTH_SHORT,
    });
  }
}

function YokassaScreen() {
	const navigation = useNavigation();
	const idempotenceKey = uuidv4();
	const [modalVisible, setModalVisible] = useState(false);
	const [modalText, setModalText] = useState('');

	let paymentId = '';

  const handleOpenInAppBrowser = async (url) => {
    try {
      const result = await InAppBrowser.open(url, {});
      //const test = await InAppBrowser.isAvailable()
      console.log('InAppBrowser status', result.type);

			if (result.type == 'cancel' || result.type == 'dismiss') {
				getPurchaseStatus(paymentId)
			}

    } catch (error) {
      console.error(error)
    }
  };

  const purchase = async (itemID, value) => {
		console.log(itemID, value);

    const createPayload: ICreatePayment = {
        item: {
          itemID: itemID
        },
        amount: {
            value: value,
            currency: 'RUB'
        },
				description: itemID,
        // payment_method_data: {
        //     type: 'bank_card'
        // },
				capture: true,
        confirmation: {
            type: 'redirect',
            return_url: 'myapp://purchasescreen'
        }
    };

    try {
        const payment = await checkout.createPayment(createPayload, idempotenceKey);
        const url = payment.confirmation.confirmation_url;
        handleOpenInAppBrowser(url);
				paymentId = payment.id;
				//console.log('Browser opened. Payment ID created: ', paymentId);

    } catch (error) {
        console.error(error);
    }
  }

	const getPurchaseStatus = async (paymentId) => {
		try {
		    const payment = await checkout.getPayment(paymentId);
		    console.log(payment)
				if (payment.status == 'succeeded') {
					userCoinsBalance('+', payment.description.slice(5));
					setModalVisible(true);

				} else {
					return false;

				}
		} catch (error) {
		     console.error(error);
		}
	}

	const products = [
		{ index: 1, productId: 'coins245', price:'45', about: '245 монет (~5 подсказок)', currency: 'руб.' },
		{ index: 2, productId: 'coins2450', price:'175', about: '2450 монет (~50 подсказок)', currency: 'руб.' },
		{ index: 3, productId: 'coins4900', price:'250', about: '4900 монет (~100 подсказок)', currency: 'руб.' }
	];

	const RepeatImage = ({ times }) => {
	  return (
			<View style={{flexDirection:'row'}}>
				{Array(times).fill().map((_, index) => (
					<Image
						key={index}
						style={styles.itemIcon}
						source={require('./app/assets/smallpack.png')}
						/>
					))}
			</View>
	  );
	};

  return (
    <View style={{padding:20}}>

			{products.map((products) => (
				<View
					key={products.productId}
					style={styles.itemCard}
				>
				  <View style={styles.itemHeader}>
					  <Text style={{fontSize:16}}>{products.about}</Text>
						<RepeatImage times={products.index} />
				  </View>

				  <View style={{ alignSelf: 'flex-end'}}>
				    <TouchableOpacity
				      onPress={() => {
								purchase(products.productId, products.price)
								let coinsSum = products.productId.slice(5)
								setModalText('Оплата прошла успешно. Начислено ' + coinsSum + ' монет.')
							}}
				      style={styles.payButton}
				      >
				      <Text style={{ fontWeight: 'bold', color: 'white', textAlign:'center'}}>
				        Купить за {'\n'} {products.price} {products.currency}
				      </Text>
				    </TouchableOpacity>
				  </View>

				</View>
			))}


      <Text style={styles.ofertaText}>
				Нажимая кнопку "Купить" Вы принимаете условия
			</Text>
	      <TouchableOpacity
	        onPress={() => navigation.navigate('Pdf')}>
	        <Text style={{ fontWeight: 'bold', textDecorationLine:'underline', color:'blue', fontSize:16, textAlign:'center' }}>Публичной оферты</Text>
	      </TouchableOpacity>


			<Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={stylesModal.centeredView}>
          <View style={stylesModal.modalView}>

            <Text style={stylesModal.modalText}>
              {modalText}
            </Text>

						<View style={{flexDirection: 'row', columnGap:10}}>
	            <Pressable
	              style={[stylesModal.button, stylesModal.buttonClose]}
	              onPress={() => {
	                setModalVisible(!modalVisible)
									navigation.goBack()

	              }}>
	              <Text style={stylesModal.textStyle}>В меню</Text>
	            </Pressable>

							<Pressable
	              style={[stylesModal.button, stylesModal.buttonClose]}
	              onPress={() => {
	                setModalVisible(!modalVisible)
	              }}>
	              <Text style={stylesModal.textStyle}>Купить еще</Text>
	            </Pressable>
						</View>
          </View>
        </View>
      </Modal>


    </View>

  )
}

export default function App() {
	React.useEffect(() => {
		(async () => {
				await MobileAds.initialize();
		})();
	});

  return (
		<Navigation
			linking={linking}
		/>
	)
}
