import React, {useEffect, useState} from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AnimatedLetterText, {
  AnimationDirection,
} from 'react-native-animated-letter-text';

const DIRECTIONS: AnimationDirection[] = [
  'default',
  'top-to-bottom',
  'bottom-to-top',
  'random',
];

const TRANSLATE_PRESETS = [15, 30, 50];
const WORD_PRESETS = ['READY', 'FAST!', 'REACT', 'HELLO', '99.9%', 'LIVE🚀'];

export default function TestScreen() {
  const [value, setValue] = useState<string | number>(1284);
  const [autoPlay, setAutoPlay] = useState(false);

  // Playground toggles
  const [direction, setDirection] = useState<AnimationDirection>('default');
  const [translateValue, setTranslateValue] = useState(30);
  const [flipLetter, setFlipLetter] = useState(false);
  const [sameDelay, setSameDelay] = useState(false);
  const [horizontal, setHorizontal] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [disableEntry, setDisableEntry] = useState(false);
  const [disableExit, setDisableExit] = useState(false);

  useEffect(() => {
    if (!autoPlay) {
      return;
    }
    const timer = setInterval(() => {
      setValue((prev) =>
        typeof prev === 'number'
          ? prev + 1
          : Math.floor(1000 + Math.random() * 9000),
      );
    }, 850);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const adjustNumber = (delta: number) => {
    setValue((prev) => {
      const numeric = typeof prev === 'number' ? prev : parseInt(prev, 10);
      return Number.isNaN(numeric) ? 1000 + delta : numeric + delta;
    });
  };

  const setRandomNumber = () => {
    setValue(Math.floor(1000 + Math.random() * 9000));
  };

  const cycleWord = () => {
    setValue((prev) => {
      const idx = WORD_PRESETS.indexOf(String(prev));
      return WORD_PRESETS[(idx + 1) % WORD_PRESETS.length];
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>AnimatedLetterText</Text>
            <Text style={styles.subtitle}>
              Native-driven character animations
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setAutoPlay((v) => !v)}
            style={[styles.autoBtn, autoPlay && styles.autoBtnActive]}>
            <Text
              style={[
                styles.autoBtnText,
                autoPlay && styles.autoBtnTextActive,
              ]}>
              {autoPlay ? '⏸ Auto' : '▶ Auto'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Hero Meter Board */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroLabel}>LIVE METER BOARD</Text>
            <View style={styles.valueBadge}>
              <Text style={styles.valueBadgeText}>{String(value)}</Text>
            </View>
          </View>

          <View style={styles.heroStage}>
            <AnimatedLetterText
              value={value}
              letterStyle={styles.heroTile}
              containerStyle={styles.heroBoard}
            />
          </View>

          <View style={styles.actionRow}>
            {[-10, -1, 1, 10].map((delta) => (
              <TouchableOpacity
                key={delta}
                activeOpacity={0.75}
                onPress={() => adjustNumber(delta)}
                style={styles.stepBtn}>
                <Text style={styles.stepBtnText}>
                  {delta > 0 ? `+${delta}` : delta}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.presetRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={setRandomNumber}
              style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Random 4-Digit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={cycleWord}
              style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Cycle Text / Emoji</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Animation Modes Grid */}
        <Text style={styles.sectionTitle}>Animation Modes</Text>
        <View style={styles.grid}>
          <View style={styles.gridCard}>
            <Text style={styles.cardTitle}>Staggered Roll</Text>
            <Text style={styles.cardCode}>default</Text>
            <View style={styles.cardStage}>
              <AnimatedLetterText
                value={value}
                letterStyle={styles.smallTile}
              />
            </View>
          </View>

          <View style={styles.gridCard}>
            <Text style={styles.cardTitle}>Flip (rotateX)</Text>
            <Text style={styles.cardCode}>flipLetter</Text>
            <View style={styles.cardStage}>
              <AnimatedLetterText
                value={value}
                letterStyle={styles.accentTile}
                flipLetter
                animateOnLoad={false}
              />
            </View>
          </View>

          <View style={styles.gridCard}>
            <Text style={styles.cardTitle}>Same Delay</Text>
            <Text style={styles.cardCode}>isSameAnimationDelay</Text>
            <View style={styles.cardStage}>
              <AnimatedLetterText
                value={value}
                letterStyle={styles.smallTile}
                isSameAnimationDelay
              />
            </View>
          </View>

          <View style={styles.gridCard}>
            <Text style={styles.cardTitle}>Horizontal</Text>
            <Text style={styles.cardCode}>animateHorizontally</Text>
            <View style={styles.cardStage}>
              <AnimatedLetterText
                value={value}
                letterStyle={styles.smallTile}
                animateHorizontally
              />
            </View>
          </View>

          <View style={styles.gridCard}>
            <Text style={styles.cardTitle}>Fade Only</Text>
            <Text style={styles.cardCode}>disableTranslation</Text>
            <View style={styles.cardStage}>
              <AnimatedLetterText
                value={value}
                letterStyle={styles.accentTile}
                disableEntryTranslation
                disableExitTranslation
              />
            </View>
          </View>

          <View style={styles.gridCard}>
            <Text style={styles.cardTitle}>Vertical Stack</Text>
            <Text style={styles.cardCode}>textVertical</Text>
            <View style={styles.cardStage}>
              <AnimatedLetterText
                value={value}
                letterStyle={styles.verticalChar}
                textVertical
                animateHorizontally
                isSameAnimationDelay
              />
            </View>
          </View>
        </View>

        {/* Interactive Custom Playground */}
        <Text style={styles.sectionTitle}>Custom Playground</Text>
        <View style={styles.playgroundCard}>
          <View style={styles.playgroundStage}>
            <AnimatedLetterText
              value={value}
              animationDirection={direction}
              translateValue={translateValue}
              flipLetter={flipLetter}
              isSameAnimationDelay={sameDelay}
              animateHorizontally={horizontal}
              textVertical={vertical}
              disableEntryTranslation={disableEntry}
              disableExitTranslation={disableExit}
              letterStyle={styles.playgroundTile}
            />
          </View>

          <Text style={styles.controlLabel}>animationDirection</Text>
          <View style={styles.pillRow}>
            {DIRECTIONS.map((dir) => (
              <TouchableOpacity
                key={dir}
                onPress={() => setDirection(dir)}
                style={[styles.pill, direction === dir && styles.pillActive]}>
                <Text
                  style={[
                    styles.pillText,
                    direction === dir && styles.pillTextActive,
                  ]}>
                  {dir}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.controlLabel}>translateValue</Text>
          <View style={styles.pillRow}>
            {TRANSLATE_PRESETS.map((dist) => (
              <TouchableOpacity
                key={dist}
                onPress={() => setTranslateValue(dist)}
                style={[
                  styles.pill,
                  translateValue === dist && styles.pillActive,
                ]}>
                <Text
                  style={[
                    styles.pillText,
                    translateValue === dist && styles.pillTextActive,
                  ]}>
                  {dist}dp
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.switchList}>
            <ToggleRow
              label="flipLetter"
              value={flipLetter}
              onChange={setFlipLetter}
            />
            <ToggleRow
              label="isSameAnimationDelay"
              value={sameDelay}
              onChange={setSameDelay}
            />
            <ToggleRow
              label="animateHorizontally"
              value={horizontal}
              onChange={setHorizontal}
            />
            <ToggleRow
              label="textVertical"
              value={vertical}
              onChange={setVertical}
            />
            <ToggleRow
              label="disableEntryTranslation"
              value={disableEntry}
              onChange={setDisableEntry}
            />
            <ToggleRow
              label="disableExitTranslation"
              value={disableExit}
              onChange={setDisableExit}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ToggleRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <View style={styles.switchRow}>
      <Text style={styles.switchLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{false: '#CBD5E1', true: '#818CF8'}}
        thumbColor={value ? '#4F46E5' : '#FFFFFF'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  autoBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  autoBtnActive: {
    backgroundColor: '#4F46E5',
  },
  autoBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  autoBtnTextActive: {
    color: '#FFFFFF',
  },
  heroCard: {
    backgroundColor: '#0F172A',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#0F172A',
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 6},
    elevation: 4,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
  },
  valueBadge: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  valueBadgeText: {
    color: '#A5B4FC',
    fontSize: 12,
    fontWeight: '700',
  },
  heroStage: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  heroBoard: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
  },
  heroTile: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    backgroundColor: '#334155',
    width: 38,
    height: 46,
    lineHeight: 46,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 8,
    marginHorizontal: 3,
    overflow: 'hidden',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  stepBtn: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#1E293B',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  stepBtnText: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '700',
  },
  presetRow: {
    flexDirection: 'row',
    marginTop: 2,
  },
  primaryBtn: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#4F46E5',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  secondaryBtn: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#334155',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  gridCard: {
    width: '48.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  cardCode: {
    fontSize: 11,
    color: '#6366F1',
    fontWeight: '600',
    marginTop: 2,
  },
  cardStage: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  smallTile: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    backgroundColor: '#0F172A',
    width: 22,
    height: 27,
    lineHeight: 27,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 6,
    marginHorizontal: 1.5,
    overflow: 'hidden',
  },
  accentTile: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    backgroundColor: '#4F46E5',
    width: 22,
    height: 27,
    lineHeight: 27,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 14,
    marginHorizontal: 1.5,
    overflow: 'hidden',
  },
  verticalChar: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 16,
  },
  playgroundCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  playgroundStage: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    minHeight: 84,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginBottom: 14,
  },
  playgroundTile: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    width: 34,
    height: 40,
    lineHeight: 40,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 8,
    marginHorizontal: 3,
    overflow: 'hidden',
  },
  controlLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 6,
    marginTop: 6,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    marginRight: 6,
    marginBottom: 6,
  },
  pillActive: {
    backgroundColor: '#4F46E5',
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  pillTextActive: {
    color: '#FFFFFF',
  },
  switchList: {
    marginTop: 6,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E2E8F0',
  },
  switchLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
});
