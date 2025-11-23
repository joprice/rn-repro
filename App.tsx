/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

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
import {
  atom,
  injectAtomValue,
  injectPromise,
  injectWhy,
  useAtomInstance,
  useAtomState,
  useAtomValue,
} from '@zedux/react';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
});

const counterAtom = atom('counter', 0);

const counterPromiseAtom = atom('counter-promise', () => {
  const count = injectAtomValue(counterAtom);
  console.log(injectWhy().map(m => m.reasons));
  return injectPromise(
    async c => {
      console.log(c);
      return null;
    },
    [count],
  );
});

function AppContent() {
  console.log('render content');
  const safeAreaInsets = useSafeAreaInsets();
  // const [count, setCount] = useState(0);
  const [_count, setCount] = useAtomState(counterAtom);
  const count = useAtomValue(counterPromiseAtom).data;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
      }}
    >
      <Button
        title={`Pressed ${count}`}
        color={'blue'}
        onPress={() => {
          setCount(count => count + 1);
        }}
      />
    </View>
  );
}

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

export default App;
