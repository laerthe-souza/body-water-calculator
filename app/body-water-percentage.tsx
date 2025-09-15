import bodyWaterPercentageBackground from '@/assets/images/body-water-percentage-background.png';
import bodyWater from '@/assets/images/body-water.png';
import boy from "@/assets/images/boy.png";
import girl from "@/assets/images/girl.png";
import man from "@/assets/images/man.png";
import olderMan from "@/assets/images/older-man.png";
import olderWoman from "@/assets/images/older-woman.png";
import restartButton from '@/assets/images/restart-button.png';
import woman from "@/assets/images/woman.png";
import youngerMan from "@/assets/images/younger-man.png";
import youngerWoman from "@/assets/images/younger-woman.png";
import { calculateWaterPercentage } from '@/helpers/calculate-water-percentage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Animated, Image, ImageBackground, StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Mask, Image as SvgImage } from 'react-native-svg';

const people = {
  male: {
    child: boy,
    younger: youngerMan,
    adult: man,
    elderly: olderMan,
  },
  female: {
    child: girl,
    younger: youngerWoman,
    adult: woman,
    elderly: olderWoman,
  }
} as const;

export default function BodyWaterPercentageScreen() {
  const router = useRouter();
  
  const { gender, years, height, weight } = useLocalSearchParams<{ gender: 'male' | 'female', years: string; weight: string; height: string }>();

  let personKey: keyof typeof people[typeof gender] = 'child';

  if (Number(years) >= 13 && Number(years) < 18) {
    personKey = 'younger'
  } else if (Number(years) >= 18 && Number(years) < 60) {
    personKey = 'adult'
  } else if (Number(years) >= 60) {
    personKey = 'elderly'
  }
  
  const waterHeight = new Animated.Value(1315);
  const scaleUpPercentage = new Animated.Value(0);
  const scaleUpRestartButton = new Animated.Value(0);

  const waterPercentage = calculateWaterPercentage({ gender, age: Number(years), height: Number(height), weight: Number(weight) })

  const waterBodyPercentage = 1315 + (waterPercentage / 100) * (530 - 1315);

  useEffect(() => {
    Animated.timing(waterHeight, {
      toValue: waterBodyPercentage,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(scaleUpPercentage, {
      toValue: 1,
      duration: 1000,
      delay: 500,
      useNativeDriver: true,
    }).start();

    Animated.timing(scaleUpRestartButton, {
      toValue: 1,
      duration: 1000,
      delay: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ImageBackground style={styles.container} source={bodyWaterPercentageBackground}>
      <Svg
        width="200"
        height="400"
      >
        <SvgImage
          href={people[gender][personKey]}
          width="200"
          height="400"
        />

        <Mask id="water">
          <SvgImage
            href={people[gender][personKey]}
            width="200"
            height="400"
          />
        </Mask>

        <AnimatedSvgImage
          href={bodyWater}
          width={200}
          height={waterHeight}
          mask="url(#water)"
        />
      </Svg>

      <View>
        <Animated.Text style={{ fontSize: 80, textAlign: 'center', fontFamily: 'WaterGallon', color: 'white', transform: [{ scale: scaleUpPercentage }] }}>{waterPercentage}%</Animated.Text>

        <Touchable
          style={{ transform: [{ scale: scaleUpRestartButton }] }}
          onPress={() => {
            router.push('/')
          }}
        >
          <Image source={restartButton} style={{ width: 200, resizeMode: 'contain', alignSelf: 'center', height: 80 }} />
        </Touchable>
      </View>
    </ImageBackground>
  );
}

const AnimatedSvgImage = Animated.createAnimatedComponent(SvgImage);
const Touchable = Animated.createAnimatedComponent(TouchableOpacity)

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '100%',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center'
  },
});
