import { StyleSheet } from 'react-native';

const Styles = StyleSheet.create({
  container: {
    display: 'flex',
    marginTop: 120,
    justifyContent: 'center',
    padding: 5,
    flexDirection: 'row',
    zIndex:1,
  },
  containerBack: {
    display: 'flex',
    top:-77, //-60
    justifyContent: 'center',
    padding: 5,
    flexDirection: 'row',
    zIndex:0,
  },
  containerInfo: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    columnGap: 88,
    padding:5,
    marginTop:20,

  },
  count: {
    fontSize: 20,
    color: '#333',
    fontWeight:400,
    fontFamily: 'BubbleSansRegular',
    width:50,
    textAlign:'left'
  },
  coins: {
    fontSize: 20,
    color: '#333',
    fontWeight:400,
    fontFamily: 'BubbleSansRegular',
    width:95,
    textAlign:'right'
  },
  level: {
    fontSize: 20,
    color: '#333',
    fontWeight:400,
    fontFamily: 'BubbleSansRegular',
    top:15,
    width:95,
    textAlign:'right'
  },
  levelIcon: {
    height: 22,
    width: 22,
    top:14,
    marginLeft: 7,
  },
  tipIcon: {
    height: 42,
    width: 42,
    marginBottom:20
  },
  square: {
    height: 50,
    width: 50,
    marginLeft: 5,
    marginRight: 5,
    borderColor: 'lightgray',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    fontSize: 32,
    textTransform: 'uppercase',
    textAlign: 'center',
    //elevation: 20,
    shadowColor: '#171717',
    shadowOffset: {height: 5},
    shadowOpacity: 0.3,
    shadowRadius: 7,
    fontFamily: 'BubbleSansRegular',

  },
  squareDefault: {
    backgroundColor:'#fac737bd'
  },
  squareHaveText: {
    backgroundColor:'#ffe26e'
  },
  squareSuccess: {
    backgroundColor:'#84c257'
  },
  squareFail: {
    backgroundColor:'#f2845e'
  },
  squareBack: {
    height: 50,
    width: 50,
    marginLeft: 5,
    marginRight: 5,
    borderColor: 'gray',
    borderWidth: 0,
    borderRadius: 5,
    padding: 10,
    fontSize: 32,
    textTransform: 'uppercase',
    textAlign: 'center',
    backgroundColor:'#f0f0f0',
    fontFamily: 'BubbleSansRegular',
    elevation:5,

  },
  hidInput: {
    height: 0,
    width: 0,
    borderWidth: 0,
    margin: 12,
    padding: 10,
    outlineStyle: 'none',
  },
  buttonsContainer: {
    display: 'flex',
    justifyContent: 'center',
    textAlign: 'center',
    flexDirection: 'row',
    columnGap: 50,
    top: -60

  },
  button: {
    minWidth:120,
  //  height:30,
    padding: 8,
    marginTop:10,
    backgroundColor: '#6a97de',
    elevation: 5,
    borderRadius: 15,
    shadowColor: '#171717',
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
  menuButton: {
    width:220,
    padding: 10,
    marginTop:10,
    elevation: 5,
    backgroundColor: '#6a97de',
    borderRadius: 15,
    shadowColor: '#171717',
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
  textButton: {
    color: '#fff',
    fontWeight:900,
    fontSize:16,
    textAlign: 'center',
    verticalAlign: 'center',
  },
  home: {
    display: 'flex',
    flexDirection: 'column',
    alignItems:'center',
    marginTop: 20,
    padding: 5,
  },
  alert: {
    textAlign: 'center',
  },
//Style for Purchases screen below
  itemCard: {
    display:'flex',
    flexDirection: 'column',
    height:100,
    marginBottom:20,
    padding:10,
    borderWidth:1,
    borderRadius:10,
    borderColor:'#cfc180',
    backgroundColor:'lightgray',
    elevation:5,
    textAlign:'right',
    alignItems:'right',
  },
  itemHeader: {
    display:'flex',
    //borderWidth:1,
    width:210,
  },
  ofertaText: {
    textAlign: 'center',
    fontSize:16
  },
  payButton: {
    //borderWidth:1,
    marginTop:-45,
    width:100,
    padding: 6,
    backgroundColor: '#6a97de',
    elevation: 5,
    borderRadius: 12,

  },
  itemIcon: {
    height:50,
    width:50,
    marginTop:10,
  }
});

export default Styles;
