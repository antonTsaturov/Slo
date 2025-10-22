import { View } from 'react-native';

import { useThemeColor } from '../hooks/useThemeColor';

export type ThemedViewProps = View & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  return <View style={{ backgroundColor }} {...otherProps} />;
}
