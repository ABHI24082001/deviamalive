import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  AppState,
} from "react-native";
import Video from "react-native-video";

const CDN_BASE = "https://cdn.iamalive.app";
const PROCESSED = "/processed/mobile/";
const PREVIEW = "/processed/preview/";

type Props = {
  src: string;
  isVisible: boolean;
};

const VideoPlayer: React.FC<Props> = ({
  src,
  isVisible,
}) => {
  const processedVideo = `${CDN_BASE}${PROCESSED}${src}`;
  const originalVideo = `${CDN_BASE}/${src}`;

  const previewPoster = `${CDN_BASE}${PREVIEW}${src}.webp`;
  const processedPoster = `${CDN_BASE}${PROCESSED}${src}.webp`;
  const originalPoster = `${CDN_BASE}/${src}.webp`;

  const [videoUri, setVideoUri] = useState(processedVideo);
  const [posterUri, setPosterUri] = useState(previewPoster);
  const [retry, setRetry] = useState(false);
  const [appState, setAppState] = useState(AppState.currentState);

  // Pause video if app goes background
  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      (nextState) => {
        setAppState(nextState);
      }
    );

    return () => subscription.remove();
  }, []);

  const handleVideoError = () => {
    if (videoUri === processedVideo) {
      setVideoUri(originalVideo);
    } else {
      setRetry(true);
    }
  };

  const handlePosterError = () => {
    if (posterUri === previewPoster) setPosterUri(processedPoster);
    else if (posterUri === processedPoster)
      setPosterUri(originalPoster);
  };

  // FINAL playback control logic
  const shouldPause =
    !isVisible || appState !== "active";

  return (
    <View style={styles.container}>
      <Video
        source={{ uri: videoUri }}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
        repeat
        paused={shouldPause}
        poster={posterUri}
        posterResizeMode="cover"
        onError={handleVideoError}
        ignoreSilentSwitch="ignore"
        playInBackground={false}
        playWhenInactive={false}
      />

      {retry && (
        <TouchableOpacity
          style={styles.retry}
          onPress={() => {
            setRetry(false);
            setVideoUri(processedVideo);
          }}
        >
          <Text style={{ color: "#fff" }}>
            Tap to retry
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default React.memo(VideoPlayer);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  retry: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
});