import { useState } from 'react';

import { ScrollView, View, TouchableOpacity, Text } from 'react-native';
import Collapsible from 'react-native-collapsible';
import StylesAbout from '../stylesabout';
const stylesAbout = StylesAbout;


export default function AboutScreen() {
  const [isCollapsed1, setIsCollapsed1] = useState(true);
  const [isCollapsed2, setIsCollapsed2] = useState(true);
  const [isCollapsed3, setIsCollapsed3] = useState(true);
  const [isCollapsed4, setIsCollapsed4] = useState(true);
  const [isCollapsed5, setIsCollapsed5] = useState(true);
  return (
		<ScrollView>
	    <View style={{marginTop:20}}>

	      <TouchableOpacity onPress={() => setIsCollapsed1(!isCollapsed1)}>
	        <Text style={stylesAbout.header}>Как играть</Text>
	      </TouchableOpacity>
	      <Collapsible collapsed={isCollapsed1}>
	        <View >
	          <Text style={stylesAbout.text}>{'\t'}Сло** загадывает слова и
            показывает от 1 до 3 букв, которые есть в этих словах (шаблон). Для
            каждого шаблона вы можете написать 1, 2 или 3 слова (см. счетчик сверху).
	          {'\n'}{'\t'}Подберите любое слово из пяти букв, которое подойдет
            под указанный шаблон и напишите его. Если вы угадали слово, то
            результат будет засчитан. Когда все загаданные для шаблона слова
            будут верно угаданы, вам будет начислено 2 монеты. Нажмите кнопку
            "Продолжить" и играйте с новым шаблоном.</Text>
	        </View>
	      </Collapsible>

	      <TouchableOpacity onPress={() => setIsCollapsed2(!isCollapsed2)}>
	        <Text style={stylesAbout.header}>Словарь</Text>
	      </TouchableOpacity>
	      <Collapsible collapsed={isCollapsed2}>
	        <View >
	          <Text style={stylesAbout.text}>{'\t'}Основной словарь игры содержит
            более 2000 наиболее популярных слов русского языка (существительные,
            прилагательные, глаголы и наречия).
	          {'\n'}{'\t'}Словарь постоянно совершенствуется, в него добавляются
            новые слова. Если Сло** не узнал ваше слово — обязательно напишите
            это в отзывах и мы добавим его. Оставить отзыв можно в разделе
            "О приложении".
	          </Text>
	        </View>
	      </Collapsible>

	      <TouchableOpacity onPress={() => setIsCollapsed3(!isCollapsed3)}>
	        <Text style={stylesAbout.header}>Подсказки от ИИ</Text>
	      </TouchableOpacity>
	      <Collapsible collapsed={isCollapsed3}>
	        <View >
	          <Text style={stylesAbout.text}>{'\t'}Если вы затрудняетесь с поиском
            подходящего слова - нажмите "Спросить ИИ" и получите подсказку от
            искуственного интеллекта. Подсказка "сгорит" только тогда, когда вы
            введете слово по подсказке, или перейдете на следующий шаблон.
            Стоимость генерации одной подсказки — 49 монет.
	          </Text>
	        </View>
	      </Collapsible>

	      <TouchableOpacity onPress={() => setIsCollapsed4(!isCollapsed4)}>
	        <Text style={stylesAbout.header}>Монеты</Text>
	      </TouchableOpacity>
	      <Collapsible collapsed={isCollapsed4}>
	        <View >
	          <Text style={stylesAbout.text}>{'\t'}За генерацию искуственным
            интеллектом одной подсказки списывается 49 монет. Если вы угадали
            все слова для шаблона, то вам будет начислено 2 монеты. За пропуск
            шаблона будет списано 6 монет. Покупайте дополнительные монеты,
            чтобы чаще использовать подсказки от Искуственного Интеллекта.
	          </Text>
	        </View>
	      </Collapsible>

	      <TouchableOpacity onPress={() => setIsCollapsed5(!isCollapsed5)}>
	        <Text style={stylesAbout.header}>Уровни</Text>
	      </TouchableOpacity>
	      <Collapsible collapsed={isCollapsed5}>
	        <View >
	          <Text style={stylesAbout.text}>{'\t'}С каждым разгаданным шаблоном
            ваш уровень повышается. Разгадывайте больше слов и копите уровни.
	          </Text>
	        </View>
	      </Collapsible>

	    </View>
		</ScrollView>
  );
}
