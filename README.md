# React Native Animated Letter Text 🚀

Smooth, native-driven character-by-character text animations for React Native — ideal for counters, meter boards, scoreboards, and dynamic numeric or text displays.

## Features

- **Native-driven 60fps animations** using `Animated.spring` with `useNativeDriver: true`
- **Smart directional transitions** (`'default'` auto-detects value increase/decrease, plus `'top-to-bottom'`, `'bottom-to-top'`, and `'random'`)
- **Independent entry & exit controls** (horizontal, vertical, fade-only, or 3D `rotateX` flip)
- **Vertical or horizontal text layout** (`textVertical`)
- **Staggered or synchronized delays** (`isSameAnimationDelay`)
- **Unicode & emoji safe**, zero third-party dependencies, **TypeScript** ready, and screen-reader accessible

---

## Installation

```bash
npm install react-native-animated-letter-text
```

or with Yarn:

```bash
yarn add react-native-animated-letter-text
```

> **Peer dependencies:** `react >= 16.8.0` and `react-native >= 0.61.0`

---

## Showcase Demo

Interactive showcase built with [`example/TestScreen.tsx`](example/TestScreen.tsx) demonstrating staggered roll, `rotateX` flip, synchronized delay, horizontal/vertical layouts, fade-only transitions, and emoji support:

<video src="assets/animated-text.webm" controls muted playsinline width="320">
  <a href="assets/animated-text.webm">Watch showcase demo (animated-text.webm)</a>
</video>

[Download / Watch Showcase Video (`assets/animated-text.webm`)](assets/animated-text.webm)

---

## Quick Start

```tsx
import React, { useState } from 'react';
import { View, StyleSheet, Button } from 'react-native';
import AnimatedLetterText from 'react-native-animated-letter-text';

export default function App() {
  const [value, setValue] = useState(1);

  return (
    <View style={styles.container}>
      <AnimatedLetterText value={value} letterStyle={styles.letter} />
      <View style={styles.spacer} />
      <Button
        title="Increment by 4"
        onPress={() => setValue((val) => val + 4)}
      />
      <View style={styles.spacer} />
      <Button
        title="Decrement by 4"
        onPress={() => setValue((val) => val - 4)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  letter: {
    fontSize: 24,
    fontWeight: '600',
  },
  spacer: {
    height: 16,
  },
});
```

---

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| number` | **Required** | The text or number to display and animate character by character. |
| `animationDirection` | [`AnimationDirection`](#typescript) | `'default'` | Direction of character motion: `'default'` (animates top-to-bottom on increase, bottom-to-top on decrease), `'top-to-bottom'`, `'bottom-to-top'`, or `'random'`. |
| `containerStyle` | `StyleProp<ViewStyle>` | — | Styles applied to the outer container `View`. |
| `letterStyle` | `StyleProp<TextStyle>` | — | Styles applied to each animated character `Text`. |
| `translateValue` | `number` | `30` | Translation distance (in dp) for entry and exit slide animations. |
| `isSameAnimationDelay` | `boolean` | `false` | When `true`, all changed characters animate simultaneously; when `false`, each character uses a random `0–200ms` stagger. |
| `disableEntryTranslation` | `boolean` | `false` | Disables slide translation on entering characters (opacity still animates). |
| `disableExitTranslation` | `boolean` | `false` | Disables slide translation on exiting characters (opacity still animates). |
| `textVertical` | `boolean` | `false` | Arranges characters in a vertical column instead of a horizontal row. |
| `animateHorizontally` | `boolean` | `false` | Slides both entering and exiting characters horizontally (`translateX`) instead of vertically (`translateY`). |
| `animateEntryHorizontally` | `boolean` | `false` | Slides only entering characters horizontally (`translateX`). |
| `animateExitHorizontally` | `boolean` | `false` | Slides only exiting characters horizontally (`translateX`). |
| `flipLetter` | `boolean` | `false` | Enables a vertical flip (`rotateX`) transition instead of slide translation. |
| `animateOnLoad` | `boolean` | `true` | Animates characters when the component first mounts. |

> **Note:** Each character slot updates independently when its character changes, so unchanged characters remain still while only modified digits/letters animate.

---

## Advanced Usage

```tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import Slider from '@react-native-community/slider';
import AnimatedLetterText from 'react-native-animated-letter-text';

export default function App() {
  const [value, setValue] = useState<string | number>(188);

  const setRandomNumber = () => {
    const min = 1000;
    const max = 9999;
    setValue(Math.floor(Math.random() * (max - min + 1)) + min);
  };

  const setRandomWord = () => {
    const alphabet = 'abcd';
    let randomWord = '';
    for (let i = 0; i < 4; i++) {
      randomWord += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    setValue(randomWord);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Value: <Text style={styles.bold}>{value}</Text>
      </Text>

      <View style={styles.row}>
        <Text>Staggered delay</Text>
        <AnimatedLetterText
          value={value}
          containerStyle={styles.board}
          letterStyle={styles.tile}
        />
      </View>

      <View style={styles.row}>
        <Text>Flip</Text>
        <AnimatedLetterText
          value={value}
          letterStyle={styles.tile}
          containerStyle={styles.flipContainer}
          flipLetter
          animateOnLoad={false}
        />
      </View>

      <View style={styles.row}>
        <Text>Same delay</Text>
        <AnimatedLetterText
          value={value}
          containerStyle={styles.board}
          letterStyle={styles.tile}
          isSameAnimationDelay
        />
      </View>

      <View style={styles.row}>
        <Text>Vertical</Text>
        <AnimatedLetterText
          value={value}
          containerStyle={styles.verticalContainer}
          textVertical
          animateHorizontally
          isSameAnimationDelay
        />
      </View>

      <View style={styles.controlsRow}>
        <Button
          title="  -  "
          onPress={() => setValue((val) => Number(val) - 1)}
        />
        <View style={styles.buttonGap} />
        <Button
          title="  +  "
          onPress={() => setValue((val) => Number(val) + 1)}
        />
      </View>

      <View style={styles.buttonBlock}>
        <Button title="Random number" onPress={setRandomNumber} />
      </View>
      <View style={styles.buttonBlock}>
        <Button title="Random word" onPress={setRandomWord} />
      </View>

      <Slider
        style={styles.slider}
        minimumValue={100}
        maximumValue={500}
        step={1}
        onValueChange={(val) => setValue(Math.floor(val))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  heading: {
    textAlign: 'center',
    marginBottom: 20,
  },
  bold: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  board: {
    backgroundColor: 'lightgrey',
    padding: 10,
  },
  tile: {
    fontSize: 20,
    fontWeight: 'bold',
    backgroundColor: '#000',
    color: '#fff',
    borderRadius: 40,
    marginHorizontal: 3,
    height: 30,
    width: 30,
    lineHeight: 30,
    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'hidden',
  },
  flipContainer: {
    justifyContent: 'center',
    marginVertical: 20,
  },
  verticalContainer: {
    alignSelf: 'center',
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  buttonGap: {
    width: 20,
  },
  buttonBlock: {
    marginTop: 15,
  },
  slider: {
    height: 40,
    marginTop: 15,
  },
});
```

---

## TypeScript

`AnimatedLetterTextProps` and `AnimationDirection` are exported for convenience:

```ts
import AnimatedLetterText, {
  AnimatedLetterTextProps,
  AnimationDirection,
} from 'react-native-animated-letter-text';
```

---

## License

ISC License — Copyright © Aswin C. All rights reserved.
