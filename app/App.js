import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// import Component1 from './Component1';
import Component2 from './component2';
import Component3 from './component3';

const App = () => {
    return (
    <SafeAreaProvider>
      <Component3 />
    </SafeAreaProvider>
  )

};

export default App;
