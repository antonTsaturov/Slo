import { Animated } from 'react-native';

// Function to start the shake animation
// export const startShake = (shakeAnimation) => {
//   Animated.sequence([
//     Animated.timing(shakeAnimation, {
//       toValue: 10,
//       duration: 50,
//       useNativeDriver: true,
//     }),
//     Animated.timing(shakeAnimation, {
//       toValue: -10,
//       duration: 50,
//       useNativeDriver: true,
//     }),
//     Animated.timing(shakeAnimation, {
//       toValue: 10,
//       duration: 50,
//       useNativeDriver: true,
//     }),
//     Animated.timing(shakeAnimation, {
//       toValue: -10,
//       duration: 50,
//       useNativeDriver: true,
//     }),
//     Animated.timing(shakeAnimation, {
//       toValue: 0,
//       duration: 50,
//       useNativeDriver: true,
//     }),
//   ]).start();
// };


// Function to start the shake animation with customizable parameters
export const startShake = (
  shakeAnimation,
  distance = 15, // Default shake distance
  duration = 110, // Default duration for each step
  numShakes = 3 // Default number of shakes
) => {
  const shakeSteps = [];

  // Create the shake sequence
  for (let i = 0; i < numShakes; i++) {
    shakeSteps.push(
      Animated.timing(shakeAnimation, {
        toValue: i % 2 === 0 ? distance : -distance,
        duration,
        useNativeDriver: true,
      })
    );
  }

  // Add the final step to return to the original position
  shakeSteps.push(
    Animated.timing(shakeAnimation, {
      toValue: 0,
      duration,
      useNativeDriver: true,
    })
  );

  // Run the animation sequence
  Animated.sequence(shakeSteps).start();
};