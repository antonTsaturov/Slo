import {Animated } from 'react-native';

const FadeInView = ({ props, text } ) => {
  const fadeAnim = new Animated.Value(0); // Initial value for opacity: 0
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

  return (
    <Animated.View // Special animatable View
      style={{
        opacity: fadeAnim, // Bind opacity to animated value
        textAlign: 'center',
      }}>
      {text}
    </Animated.View>
  );
};

export default FadeInView;