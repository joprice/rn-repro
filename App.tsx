/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import Us from 'flag-icons/flags/4x3/us.svg';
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
import { useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [count, setCount] = useState(0);

  return (
    <View style={[styles.container]}>
      <Pressable
        onPress={() => {
          setCount(count => count + 1);
        }}
      >
        <Text>
          <Us width={50} height={50} />
        </Text>
      </Pressable>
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
