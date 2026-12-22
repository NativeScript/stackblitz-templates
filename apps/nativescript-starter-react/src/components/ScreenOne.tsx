import type { NativeScriptStyle } from '@nativescript-community/react';
import { Dialogs } from '@nativescript/core';

import { useNavigation } from '../navigation';
import { ScreenTwo } from './ScreenTwo';

export function ScreenOne() {
  const navigation = useNavigation();

  return (
    <>
      <actionbar title="Screen One" />
      <flexboxlayout style={styles.container}>
        <label className="text-2xl mb-4 font-bold text-center">Hello World!</label>
        <button style={styles.button} onTap={() => Dialogs.alert('Tapped!')}>
          Tap me for an alert
        </button>
        <button style={styles.button} onTap={() => navigation.navigate(<ScreenTwo message="Hello, world!" />)}>
          Go to next screen
        </button>
      </flexboxlayout>
    </>
  );
}

const styles = {
  container: {
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  button: {
    fontSize: 24,
    color: '#2e6ddf',
  },
} satisfies Record<string, NativeScriptStyle>;
