import homeBackground from '@/assets/images/home-background.mp4';
import homeBodySubtitle from '@/assets/images/home-body-subtitle.png';
import homeGirl from '@/assets/images/home-girl.png';
import homeHole from '@/assets/images/home-hole.png';
import homeOfYourSubtitle from '@/assets/images/home-of-your-subtitle.png';
import homePercentageSubtitle from '@/assets/images/home-percentage-subtitle.png';
import homeProgressBar from '@/assets/images/home-progress-bar.png';
import homeProgress from '@/assets/images/home-progress.png';
import homeSplash from '@/assets/images/home-splash.png';
import homeStartButton from '@/assets/images/home-start-button.png';
import homeTheSubtitle from '@/assets/images/home-the-subtitle.png';
import homeTitle from '@/assets/images/home-title.png';
import homeWaterSubtitle from '@/assets/images/home-water-subtitle.png';
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoSource, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';

const videoSource: VideoSource = {
  assetId: homeBackground,
};


export default function HomeScreen() {
  const router = useRouter();

  const player = useVideoPlayer(videoSource, player => {
    player.play();
    player.loop = true;
  });

  const titleScaleUp = new Animated.Value(0);
  const percentageSubtitleFadeInFromRight = new Animated.Value(500);
  const waterSubtitleFadeInFromLeft = new Animated.Value(-300);
  const theSubtitleFadeInFromDown = new Animated.Value(100);
  const theSubtitleOpacity = new Animated.Value(0);
  const ofYourSubtitleFadeInFromRight = new Animated.Value(300);
  const bodySubtitleFadeInFromRight = new Animated.Value(300);
  const startButtonScaleUp = new Animated.Value(0);
  const girlFadeInFromDown = new Animated.Value(300);
  const girlScaleUp = new Animated.Value(0);
  const holeScaleUp = new Animated.Value(0);
  const progressBarScaleUp = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(titleScaleUp, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(percentageSubtitleFadeInFromRight, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(waterSubtitleFadeInFromLeft, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.parallel([
      Animated.timing(theSubtitleFadeInFromDown, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(theSubtitleOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(ofYourSubtitleFadeInFromRight, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
      delay: 200,
    }).start();
    
    Animated.timing(bodySubtitleFadeInFromRight, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
      delay: 400,
    }).start();

    Animated.timing(startButtonScaleUp, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
      delay: 500,
    }).start();

    Animated.timing(holeScaleUp, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
      delay: 500,
    }).start();

    Animated.timing(progressBarScaleUp, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
      delay: 1500,
    }).start();

    Animated.parallel([
      Animated.timing(girlFadeInFromDown, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
        delay: 1000,
      }),
      Animated.timing(girlScaleUp, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
        delay: 1000,
      }),
    ]).start();
  }, []);

  return (
    <>
      <VideoView
        player={player}
        style={StyleSheet.absoluteFillObject}
        nativeControls={false}
        contentFit='cover'
      />

      <View style={styles.container}>
        <View style={{ alignSelf: 'center' }}>
          <Animated.Image source={homeTitle} style={[styles.title,  { transform: [{ scale: titleScaleUp }] }]} />
          <Animated.Image source={homePercentageSubtitle} style={[styles.percentageSubtitle, { transform: [{ translateX: percentageSubtitleFadeInFromRight }] }]} />
          <Animated.Image source={homeTheSubtitle} style={[styles.theSubtitle, { transform: [{ translateY: theSubtitleFadeInFromDown }] }, { opacity: theSubtitleOpacity }]} />
          <Animated.Image source={homeWaterSubtitle} style={[styles.waterSubtitle, { transform: [{ translateX: waterSubtitleFadeInFromLeft }] }]} />
          <Animated.Image source={homeOfYourSubtitle} style={[styles.ofYourSubtitle, { transform: [{ translateX: ofYourSubtitleFadeInFromRight }] }]} />
          <Animated.Image source={homeBodySubtitle} style={[styles.bodySubtitle, { transform: [{ translateX: bodySubtitleFadeInFromRight }] }]} />
        </View>

        <View style={{ height: 100 }}>
          <TouchableOpacity onPress={() => router.push('/select-gender')}>
            <Animated.Image source={homeStartButton} style={[styles.startButton, { transform: [{ scale: startButtonScaleUp }] }]} />
          </TouchableOpacity>
        </View>

        <View style={{ alignSelf: 'center', position: 'relative' }}>
          <Animated.Image source={homeHole} style={[styles.hole,  { transform: [{ scale: holeScaleUp }] }]} />
          <Animated.Image source={homeGirl} style={[styles.girl, { transform: [{ translateY: girlFadeInFromDown }, { scale: girlScaleUp }] }]} />
          <Animated.Image source={homeProgress} style={[styles.progress, { transform: [{ scale: progressBarScaleUp }] }]} />
          <Animated.Image source={homeProgressBar} style={[styles.progressBar, { transform: [{ scale: progressBarScaleUp }] }]} />
          <Animated.Image source={homeSplash} style={[styles.splash, { transform: [ { scale: girlScaleUp }] }]} />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  title: {
    marginTop: 80,
    width: 250,
    height: 100,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  percentageSubtitle: {
    marginTop: -30,
    width: 400,
    height: 100,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  theSubtitle: {
    marginTop: -30,
    marginLeft: 40,
    width: 40,
    resizeMode: 'contain',
  },
  waterSubtitle: {
    marginTop: -100,
    marginLeft: 85,
    width: 160,
    resizeMode: 'contain',
  },
  ofYourSubtitle: {
    marginTop: -155,
    marginLeft: 245,
    width: 100,
    height: 40,
    resizeMode: 'contain',
  },
  bodySubtitle: {
    marginLeft: 245,
    width: 100,
    height: 35,
    resizeMode: 'contain',
  },
  startButton: {
    width: 300,
    height: 80,
    resizeMode: 'contain',
    alignSelf: 'center'
  },
  girl: {
    width: 300,
    resizeMode: 'contain',
    marginLeft: 60,
    height: 350,
    bottom: 38,
    zIndex: 2,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 120
  },
  hole: {
    width: 300,
    alignSelf: 'center',
    resizeMode: 'contain',
    bottom: -340,
  },
  progress: {
    width: 450,
    height: 450,
    alignSelf: 'center',
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 40,
    zIndex: 2,
  },
  progressBar: {
    width: 450,
    height: 450,
    alignSelf: 'center',
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 40,
    zIndex: 1,
  },
  splash: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 320,
    marginLeft: 30,
    zIndex: 3,
  },
});
