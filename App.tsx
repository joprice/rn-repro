import {
  ActivityIndicator,
  Button,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Suspense, useEffect, useState } from 'react';
import { open } from '@op-engineering/op-sqlite';

const db = open({
  name: 'inMemoryDb',
  location: ':memory:',
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
});

const SyncVersion = () => {
  const [version, setVersion] = useState<string | null>(null);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const run = async () => {
      console.log('querying sync');
      const result = db.executeSync('select sqlite_version() as version');
      const version = result.rows[0].version as string;
      console.log('sync result', result, version);
      setVersion(version);
    };
    void run();
  }, []);

  return <Text>Sync: {version}</Text>;
};

const AsyncVersion = () => {
  const [version, setVersion] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      console.log('querying async');
      const result = await db.execute('select sqlite_version() as version');
      const version = result.rows[0].version as string;
      console.log('async result', result, version);
      setVersion(version);
    };
    void run();
  }, []);

  return <Text>Async: {version}</Text>;
};

const Versions = () => {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ marginTop: insets.top }}>
      <AsyncVersion />
      <SyncVersion />
    </View>
  );
};

function App() {
  return (
    <SafeAreaProvider>
      <Suspense fallback={<ActivityIndicator></ActivityIndicator>}>
        <Versions />
      </Suspense>
    </SafeAreaProvider>
  );
}

export default App;
