import React, { useState } from "react";
import FastImage from "@d11/react-native-fast-image";
import { StyleSheet } from "react-native";

const CDN_BASE = "https://cdn.iamalive.app";
const PROCESSED = "/processed/mobile/";
const PREVIEW = "/processed/preview/";

type Props = {
  src: string;
};

const ProgressiveImage: React.FC<Props> = ({ src }) => {
  const preview = `${CDN_BASE}${PREVIEW}${src}`;
  const processed = `${CDN_BASE}${PROCESSED}${src}`;
  const original = `${CDN_BASE}/${src}`;

  const [uri, setUri] = useState(preview);

  const handleError = () => {
    if (uri === preview) setUri(processed);
    else if (uri === processed) setUri(original);
  };

  return (
    <FastImage
      style={styles.image}
      source={{ uri }}
      resizeMode={FastImage.resizeMode.cover}
      onError={handleError}
    />
  );
};

export default React.memo(ProgressiveImage);

const styles = StyleSheet.create({
  image: {
    flex: 1,
  },
});