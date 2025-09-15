import boy from "@/assets/images/boy.png";
import calculateButton from '@/assets/images/calculate-button.png';
import calculatePinkButton from '@/assets/images/calculate-pink-button.png';
import girl from "@/assets/images/girl.png";
import greenBoy from "@/assets/images/green-boy.png";
import greenGirl from "@/assets/images/green-girl.png";
import greenMan from "@/assets/images/green-man.png";
import greenOlderMan from "@/assets/images/green-older-man.png";
import greenOlderWoman from "@/assets/images/green-older-woman.png";
import greenWoman from "@/assets/images/green-woman.png";
import greenYoungerMan from "@/assets/images/green-younger-man.png";
import greenYoungerWoman from "@/assets/images/green-younger-woman.png";
import homeBackground from '@/assets/images/home-background.mp4';
import man from "@/assets/images/man.png";
import olderMan from "@/assets/images/older-man.png";
import olderWoman from "@/assets/images/older-woman.png";
import selectGenderManButton from '@/assets/images/select-gender-man-button.png';
import selectGenderQuestion from '@/assets/images/select-gender-question.png';
import selectGenderWomanButton from '@/assets/images/select-gender-woman-button.png';
import whiteWaterMuseum from '@/assets/images/white-water-museum.png';
import woman from "@/assets/images/woman.png";
import youngerMan from "@/assets/images/younger-man.png";
import youngerWoman from "@/assets/images/younger-woman.png";
import { SpinnerInput } from "@/components/spinner-input";
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoSource, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { Animated, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const videoSource: VideoSource = {
  assetId: homeBackground,
};

const colors = {
  male: '#2c5cd8',
  female: '#a23cc8',
}

const people = {
  male: {
    white: {
      child: boy,
      younger: youngerMan,
      adult: man,
      elderly: olderMan,
    },
    green: {
      child: greenBoy,
      younger: greenYoungerMan,
      adult: greenMan,
      elderly: greenOlderMan,
    }
  },
  female: {
    white: {
      child: girl,
      younger: youngerWoman,
      adult: woman,
      elderly: olderWoman,
    },
    green: {
      child: greenGirl,
      younger: greenYoungerWoman,
      adult: greenWoman,
      elderly: greenOlderWoman,
    }
  }
} as const

const calculate = {
  male: calculateButton,
  female: calculatePinkButton
}

export default function SelectGenderScreen() {
  const router = useRouter();

  const [isVisible, setIsVisible] = useState(false);
  const [years,setYears] = useState(1);
  const [weight, setWeight] = useState(1);
  const [height, setHeight] = useState(0.50);
  const [selectedGender, setSelectedGender] = useState<'male' | 'female'>('male');

  const player = useVideoPlayer(videoSource, player => {
    player.play();
    player.loop = true;
  });

  const questionOpacity = new Animated.Value(0);
  const manButtonScaleUp = new Animated.Value(0);
  const womanButtonScaleUp = new Animated.Value(0);
  const whiteWaterMuseumOpacity = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(questionOpacity, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(whiteWaterMuseumOpacity, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(manButtonScaleUp, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    Animated.timing(womanButtonScaleUp, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
      delay: 200
    }).start();
  }, []);

  return (
    <>
      <View style={styles.container}>
        <VideoView
          player={player}
          style={StyleSheet.absoluteFillObject}
          nativeControls={false}
          contentFit='cover'
        />

        <Animated.Image source={selectGenderQuestion} style={[styles.question, { opacity: questionOpacity }]} />
        
        <TouchableOpacity onPress={() => {
          setIsVisible(true);
          setSelectedGender('male')
        }}>
          <Animated.Image source={selectGenderManButton} style={[styles.genderButton, { transform: [{ scale: manButtonScaleUp }] }]} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => {
          setIsVisible(true);
          setSelectedGender('female')
        }}>
          <Animated.Image source={selectGenderWomanButton} style={[styles.genderButton, { marginTop: -30 }, { transform: [{ scale: womanButtonScaleUp }] }]} />
        </TouchableOpacity>

        <Animated.Image source={whiteWaterMuseum} style={[styles.whiteWaterMuseum, { opacity: whiteWaterMuseumOpacity }]} />
      </View>

      <Modal
        visible={isVisible}
        animationType="slide"
        statusBarTranslucent
        transparent
        onRequestClose={() => setIsVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={[styles.modalBox, { backgroundColor: colors[selectedGender] }]}>
            <View style={{ display: 'flex', flexDirection: 'row', width: '100%', justifyContent: 'space-around', alignItems: 'flex-end' }} >
              <Image source={years < 13 ? people[selectedGender].green.child : people[selectedGender].white.child} style={styles.people} />
              <Image source={years >= 13 && years < 18 ? people[selectedGender].green.younger : people[selectedGender].white.younger} style={styles.people} />
              <Image source={years >= 18 && years < 60 ? people[selectedGender].green.adult : people[selectedGender].white.adult} style={styles.people} />
              <Image source={years >= 60 ? people[selectedGender].green.elderly : people[selectedGender].white.elderly} style={styles.people} />
            </View>

            <View style={{ alignSelf: 'flex-start' }}>
              <Text style={{ fontSize: 30, textAlign: 'center', color: 'white', fontFamily: 'WaterGallon' }}>Idade:</Text>
              <SpinnerInput initial={years} onChange={setYears} color={colors[selectedGender]}></SpinnerInput>
            </View>

            <View style={{ alignSelf: 'flex-start' }}>
              <Text style={{ fontSize: 30, textAlign: 'center', color: 'white', fontFamily: 'WaterGallon' }}>Peso:</Text>
              <SpinnerInput unit="kg" onChange={setWeight} initial={weight} color={colors[selectedGender]}></SpinnerInput>
            </View>

            <View style={{ alignSelf: 'flex-start' }}>
              <Text style={{ fontSize: 30, textAlign: 'center', color: 'white', fontFamily: 'WaterGallon' }}>Altura:</Text>
              <SpinnerInput unit="m" step={0.01} onChange={setHeight} initial={height} color={colors[selectedGender]}></SpinnerInput>
            </View>


            <TouchableOpacity
              onPress={() => {
                setIsVisible(false);
                router.push({
                  pathname: '/body-water-percentage',
                  params: { years, height, weight, gender: selectedGender }
                })
              }}
            >
              <Image source={calculate[selectedGender]} style={{ width: 200, resizeMode: 'contain', alignSelf: 'center', height: 80 }} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  question: {
    width: 300,
    height: 200,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  genderButton: {
    width: 200,
    height: 100,
    resizeMode: 'contain',
    alignSelf: 'center'
  },
  whiteWaterMuseum: {
    width: 300,
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center'
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: '90%',
    maxWidth: 1300,
    borderRadius: 20,
    padding: 20,
    gap: 20,
  },
  people: {
    width: 50,
    height: 100,
    resizeMode: 'contain',
  },
});
