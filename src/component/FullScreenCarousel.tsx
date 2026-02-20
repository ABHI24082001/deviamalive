import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Modal,
  View,
  FlatList,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";
import Video from "react-native-video";
import { GalleryItem } from "../types/gallery";
import { buildImageUrls, buildVideoUrls } from "../util/cdn";

const { width, height } = Dimensions.get("window");

type Props = {
  visible: boolean;
  onClose: () => void;
  items: GalleryItem[];
  startIndex: number;
};

const FullScreenCarousel: React.FC<Props> = ({
  visible,
  onClose,
  items,
  startIndex,
}) => {
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  // Reset index when modal opens
  useEffect(() => {
    if (visible) {
      setCurrentIndex(startIndex);

      setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: startIndex,
          animated: false,
        });
      }, 0);
    }
  }, [visible, startIndex]);

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 60,
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: any) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index ?? 0);
      }
    }
  ).current;

  const renderItem = useCallback(
    ({ item, index }: { item: GalleryItem; index: number }) => {
      if (item.type === "image") {
        const { original } = buildImageUrls(item.src);

        return (
          <View style={styles.slide}>
            <Image
              source={{ uri: original }}
              style={styles.media}
              resizeMode="contain"
            />
          </View>
        );
      }

      const { original } = buildVideoUrls(item.src);

      return (
        <View style={styles.slide}>
          <Video
            source={{ uri: original }}
            style={styles.media}
            resizeMode="contain"
            controls
            repeat
            paused={!visible || index !== currentIndex}
          />
        </View>
      );
    },
    [currentIndex, visible]
  );

  // 🔥 VERY IMPORTANT: unmount when not visible
  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={false}
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Close Button */}
        <TouchableOpacity
          style={styles.close}
          onPress={onClose}
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>

        <FlatList
          ref={flatListRef}
          data={items}
          horizontal
          pagingEnabled
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={startIndex}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
          viewabilityConfig={viewabilityConfig}
          onViewableItemsChanged={onViewableItemsChanged}
        />
      </View>
    </Modal>
  );
};

export default React.memo(FullScreenCarousel);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  slide: {
    width,
    height,
    justifyContent: "center",
    alignItems: "center",
  },
  media: {
    width,
    height,
  },
  close: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
  },
  closeText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
});