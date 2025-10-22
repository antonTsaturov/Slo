import { Animated, Text, StyleSheet, Image, Views } from 'react-native';
import { useState } from 'react';
import StylesModal from '../../app/stylesmodal';
import RewardAdBtn from '../../app/ads/screens/ads/rewarded';


const stylesModal = StylesModal;


const ShakeAnimation = ({ shakeAnimation }) => {


  return (
    <Animated.View
      style={[
        styles.box,
        {
          transform: [{ translateY: shakeAnimation }], // Apply the animated value
        },
      ]}
      >
        <Image
          style={styles.coinsIcon}
          source={require('../assets/coins.png')}
          />

   </Animated.View>
  );
};

const styles = StyleSheet.create({
  box: {
    alignItems: 'left',

  },
  coinsIcon: {
    height: 21,
    width: 21,
    //borderWidth:1,
    top:-1,
    marginLeft:6,
  },
});

export default ShakeAnimation;
