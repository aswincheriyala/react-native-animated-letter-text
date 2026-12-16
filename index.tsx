import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {
  Animated,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

export type AnimationDirection =
  | 'top-to-bottom'
  | 'bottom-to-top'
  | 'random'
  | 'default';

export interface AnimatedLetterTextProps {
  value: string | number;
  animationDirection?: AnimationDirection;
  containerStyle?: StyleProp<ViewStyle>;
  letterStyle?: StyleProp<TextStyle>;
  translateValue?: number;
  isSameAnimationDelay?: boolean;
  disableEntryTranslation?: boolean;
  /** @deprecated Use `disableEntryTranslation` instead. */
  disableEnrtyTranslation?: boolean;
  disableExitTranslation?: boolean;
  textVertical?: boolean;
  animateHorizontally?: boolean;
  animateEntryHorizontally?: boolean;
  animateExitHorizontally?: boolean;
  flipLetter?: boolean;
  animateOnLoad?: boolean;
}

const MAX_RANDOM_DELAY_MS = 200;
const FLIP_ENTRY_DELAY_MS = 250;
const ANIM_INPUT_RANGE = [-1, 0, 1];
const OPACITY_OUTPUT_RANGE = [0, 1, 0];
const ROTATE_OUTPUT_RANGE = ['-90deg', '0deg', '90deg'];

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  exitingText: {
    position: 'absolute',
  },
});

function getEntryDelay(
  flipLetter: boolean,
  isSameAnimationDelay: boolean,
): number {
  if (flipLetter) {
    return FLIP_ENTRY_DELAY_MS;
  }
  if (isSameAnimationDelay) {
    return 0;
  }
  return Math.floor(Math.random() * (MAX_RANDOM_DELAY_MS + 1));
}

function resolveFromTop(
  direction: AnimationDirection,
  prevValue: string | number,
  nextValue: string | number,
): boolean {
  switch (direction) {
    case 'top-to-bottom':
      return true;
    case 'bottom-to-top':
      return false;
    case 'random':
      return Math.random() < 0.5;
    case 'default':
    default:
      return prevValue <= nextValue;
  }
}

function createLetterInterpolations(
  anim: Animated.Value,
  translateValue: number,
) {
  return {
    opacity: anim.interpolate({
      inputRange: ANIM_INPUT_RANGE,
      outputRange: OPACITY_OUTPUT_RANGE,
    }),
    rotate: anim.interpolate({
      inputRange: ANIM_INPUT_RANGE,
      outputRange: ROTATE_OUTPUT_RANGE,
    }),
    translate: anim.interpolate({
      inputRange: ANIM_INPUT_RANGE,
      outputRange: [-translateValue, 0, translateValue],
    }),
  };
}

function buildAnimatedTextStyle<TOpacity, TTranslate, TRotate>(
  opacity: TOpacity,
  translate: TTranslate,
  rotate: TRotate,
  flipLetter: boolean,
  disableTranslation: boolean,
  horizontal: boolean,
) {
  if (flipLetter) {
    return {
      opacity,
      transform: [{rotateX: rotate}],
    };
  }
  if (disableTranslation) {
    return {opacity};
  }
  return {
    opacity,
    transform: [horizontal ? {translateX: translate} : {translateY: translate}],
  };
}

interface AnimatedLetterProps {
  letter: string;
  fromTop: boolean;
  style?: StyleProp<TextStyle>;
  translateValue: number;
  isSameAnimationDelay: boolean;
  disableEntryTranslation: boolean;
  disableExitTranslation: boolean;
  animateEntryHorizontally: boolean;
  animateExitHorizontally: boolean;
  flipLetter: boolean;
  animateOnLoad: boolean;
}

const AnimatedLetter = React.memo(
  function AnimatedLetter({
    letter,
    fromTop,
    style,
    translateValue,
    isSameAnimationDelay,
    disableEntryTranslation,
    disableExitTranslation,
    animateEntryHorizontally,
    animateExitHorizontally,
    flipLetter,
    animateOnLoad,
  }: AnimatedLetterProps) {
    const entryAnimRef = useRef<Animated.Value | null>(null);
    if (entryAnimRef.current === null) {
      entryAnimRef.current = new Animated.Value(0);
    }
    const entryAnim = entryAnimRef.current;

    const exitAnimRef = useRef<Animated.Value | null>(null);

    const lastLetterRef = useRef(letter);
    const exitingLetterRef = useRef<string | null>(null);
    const fromTopRef = useRef(fromTop);
    fromTopRef.current = fromTop;
    const flipLetterRef = useRef(flipLetter);
    flipLetterRef.current = flipLetter;
    const isSameDelayRef = useRef(isSameAnimationDelay);
    isSameDelayRef.current = isSameAnimationDelay;

    const entrySpringRef = useRef<Animated.CompositeAnimation | null>(null);
    const exitSpringRef = useRef<Animated.CompositeAnimation | null>(null);

    const activeExitingLetter =
      letter !== lastLetterRef.current
        ? lastLetterRef.current
        : exitingLetterRef.current;

    if (activeExitingLetter !== null && exitAnimRef.current === null) {
      exitAnimRef.current = new Animated.Value(0);
    }
    const exitAnim = exitAnimRef.current;

    const entryInterp = useMemo(
      () => createLetterInterpolations(entryAnim, translateValue),
      [entryAnim, translateValue],
    );

    const exitInterp = useMemo(
      () =>
        exitAnim ? createLetterInterpolations(exitAnim, translateValue) : null,
      [exitAnim, translateValue],
    );

    useLayoutEffect(() => {
      if (!animateOnLoad) {
        return;
      }
      entryAnim.setValue(fromTopRef.current ? -1 : 1);
      const anim = Animated.spring(entryAnim, {
        toValue: 0,
        useNativeDriver: true,
        bounciness: 0,
        delay: getEntryDelay(flipLetter, isSameAnimationDelay),
      });
      entrySpringRef.current = anim;
      anim.start();

      return () => {
        anim.stop();
      };
      // Mount-only entrance animation when animateOnLoad is enabled.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useLayoutEffect(() => {
      const previousLetter = lastLetterRef.current;
      if (previousLetter === letter) {
        return;
      }

      exitingLetterRef.current = previousLetter;
      lastLetterRef.current = letter;

      entrySpringRef.current?.stop();
      exitSpringRef.current?.stop();

      const direction = fromTopRef.current;
      const shouldFlip = flipLetterRef.current;
      const sameDelay = isSameDelayRef.current;

      entryAnim.setValue(direction ? -1 : 1);
      const entrySpring = Animated.spring(entryAnim, {
        toValue: 0,
        useNativeDriver: true,
        bounciness: 0,
        delay: getEntryDelay(shouldFlip, sameDelay),
      });
      entrySpringRef.current = entrySpring;
      entrySpring.start();

      if (exitAnim) {
        exitAnim.setValue(0);
        const exitSpring = Animated.spring(exitAnim, {
          toValue: direction ? 1 : -1,
          useNativeDriver: true,
          bounciness: 0,
        });
        exitSpringRef.current = exitSpring;
        exitSpring.start();
      }

      return () => {
        entrySpring.stop();
        exitSpringRef.current?.stop();
      };
    }, [letter, entryAnim, exitAnim]);

    const entryStyle = useMemo(
      () =>
        buildAnimatedTextStyle(
          entryInterp.opacity,
          entryInterp.translate,
          entryInterp.rotate,
          flipLetter,
          disableEntryTranslation,
          animateEntryHorizontally,
        ),
      [
        entryInterp,
        flipLetter,
        disableEntryTranslation,
        animateEntryHorizontally,
      ],
    );

    const exitStyle = useMemo(
      () =>
        exitInterp
          ? buildAnimatedTextStyle(
              exitInterp.opacity,
              exitInterp.translate,
              exitInterp.rotate,
              flipLetter,
              disableExitTranslation,
              animateExitHorizontally,
            )
          : null,
      [
        exitInterp,
        flipLetter,
        disableExitTranslation,
        animateExitHorizontally,
      ],
    );

    return (
      <View>
        <Animated.Text style={[style, entryStyle]}>{letter}</Animated.Text>
        {activeExitingLetter !== null && exitStyle !== null ? (
          <Animated.Text
            accessibilityElementsHidden
            importantForAccessibility="no"
            style={[style, exitStyle, styles.exitingText]}>
            {activeExitingLetter}
          </Animated.Text>
        ) : null}
      </View>
    );
  },
  (prev, next) =>
    prev.letter === next.letter &&
    prev.style === next.style &&
    prev.translateValue === next.translateValue &&
    prev.disableEntryTranslation === next.disableEntryTranslation &&
    prev.disableExitTranslation === next.disableExitTranslation &&
    prev.animateEntryHorizontally === next.animateEntryHorizontally &&
    prev.animateExitHorizontally === next.animateExitHorizontally &&
    prev.flipLetter === next.flipLetter,
);

function AnimatedLetterTextComponent({
  value,
  animationDirection = 'default',
  containerStyle,
  letterStyle,
  isSameAnimationDelay = false,
  disableEntryTranslation,
  disableEnrtyTranslation,
  disableExitTranslation = false,
  textVertical = false,
  animateHorizontally = false,
  animateEntryHorizontally = false,
  animateExitHorizontally = false,
  translateValue = 30,
  flipLetter = false,
  animateOnLoad = true,
}: AnimatedLetterTextProps) {
  const safeValue = value ?? '';
  const stringValue = String(safeValue);
  const letters = useMemo(() => Array.from(stringValue), [stringValue]);

  const prevValueRef = useRef<string | number>(safeValue);
  const fromTop = resolveFromTop(
    animationDirection,
    prevValueRef.current,
    safeValue,
  );

  useLayoutEffect(() => {
    prevValueRef.current = safeValue;
  }, [safeValue]);

  const entryTranslationDisabled =
    disableEntryTranslation ?? disableEnrtyTranslation ?? false;
  const entryHorizontal = animateHorizontally || animateEntryHorizontally;
  const exitHorizontal = animateHorizontally || animateExitHorizontally;

  return (
    <View
      accessible
      accessibilityLabel={stringValue}
      style={[containerStyle, textVertical ? styles.column : styles.row]}>
      {letters.map((letter, index) => (
        <AnimatedLetter
          key={index}
          letter={letter}
          fromTop={fromTop}
          style={letterStyle}
          isSameAnimationDelay={isSameAnimationDelay}
          disableEntryTranslation={entryTranslationDisabled}
          disableExitTranslation={disableExitTranslation}
          animateEntryHorizontally={entryHorizontal}
          animateExitHorizontally={exitHorizontal}
          translateValue={translateValue}
          flipLetter={flipLetter}
          animateOnLoad={animateOnLoad}
        />
      ))}
    </View>
  );
}

const AnimatedLetterText = React.memo(AnimatedLetterTextComponent);

export default AnimatedLetterText;
