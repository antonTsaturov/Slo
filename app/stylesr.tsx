import { StyleSheet } from 'react-native';

const StylesR = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
		justifyContent: 'center',
    paddingLeft: 20,
    paddingRight:20,
    flexWrap: 'wrap',
  },
  button: {
    marginTop: 20,
    width: 10,
    margin: 10,
    backgroundColor:'red'
  },
  text: {
    marginTop:30,
    marginBottom: 30,
    textAlign:'left',
    alignItems: 'center',
    fontFamily: 'LiterRegular',
    fontSize:16
  },
	item: {
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
    padding: 16,
  },
  itemTitle: {
    color: '#000',
    fontWeight: '500',
  },
});

export default StylesR;
