import React from "react";
import { TouchableOpacity, StyleSheet, View } from "react-native";
import { GalleryItem } from "../types/gallery";
import ProgressiveImage from "./ProgressiveImage";
import VideoPlayer from "./VideoPlayer";

type Props = {
  item: GalleryItem;
  isVisible: boolean;
  onPress: () => void;
};

const MediaTile: React.FC<Props> = ({
  item,
  isVisible,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.container}
    >
      {item.type === "image" ? (
        <ProgressiveImage src={item.src} />
      ) : (
        <VideoPlayer
          src={item.src}
          isVisible={isVisible}
        />
      )}
    </TouchableOpacity>
  );
};

export default React.memo(MediaTile);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 4,
    overflow: "hidden",
    borderRadius: 12,
  },
});