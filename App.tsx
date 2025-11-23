/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import Flag from './es.svg';
//import Flag from 'flag-icons/flags/4x3/es.svg';
import { NewAppScreen } from '@react-native/new-app-screen';
import {
  Button,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

export function useRenderTime(label: string) {
  const start = performance.now();

  useEffect(() => {
    const end = performance.now();
    const renderTime = end - start;
    console.log(`${label} rendered in ${renderTime.toFixed(2)} ms`);
  });
}

const FlagButton = ({ onPress }: { onPress: () => void }) => {
  useRenderTime('flag');

  return (
    <Pressable onPress={onPress}>
      <Text>
        <Flag width={50} height={50} />
      </Text>
    </Pressable>
  );
};

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [count, setCount] = useState(0);

  return (
    <View style={[styles.container]}>
      <FlagButton
        onPress={() => {
          setCount(count => count + 1);
        }}
      />
      <Text>Pressed: {count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
});

export default App;
