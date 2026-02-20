import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  View,
  FlatList,
  Dimensions,
  StyleSheet,
  ActivityIndicator,
  Text,
} from "react-native";

import { fetchGallery } from "../api/galleryApi";
import { GalleryItem, PageLayout } from "../types/gallery";
import { buildPages } from "../util/buildPages";

import GalleryPage from "./GalleryPage";
import ScrollNudge from "./ScrollNudge";
import PageIndicator from "./PageIndicator";
import FullScreenCarousel from "./FullScreenCarousel";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const SmartHeroGallery = () => {
  const flatListRef = useRef<FlatList<PageLayout>>(null);

  const [items, setItems] = useState<GalleryItem[]>([]);
  const [pages, setPages] = useState<PageLayout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showNudge, setShowNudge] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalStartIndex, setModalStartIndex] = useState(0);

  // ===============================
  // Fetch Gallery
  // ===============================
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchGallery();
        setItems(data);
      } catch (err) {
        setError("Failed to load gallery");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  // ===============================
  // Build Pages (PURE FUNCTION)
  // ===============================
  useEffect(() => {
    if (items.length > 0) {
      const built = buildPages(items, { lookahead: 12 });
      setPages(built);
    }
  }, [items]);

  // ===============================
  // Viewability (Video control)
  // ===============================
  const viewabilityConfig = {
    itemVisiblePercentThreshold: 60,
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: any) => {
      if (viewableItems.length > 0) {
        const index = viewableItems[0].index ?? 0;
        setCurrentIndex(index);

        if (index !== 0) {
          setShowNudge(false);
        }
      }
    }
  ).current;

  // ===============================
  // Scroll to next page (nudge)
  // ===============================
  const handleNudgePress = useCallback(() => {
    flatListRef.current?.scrollToIndex({
      index: 1,
      animated: true,
    });
    setShowNudge(false);
  }, []);

  // ===============================
  // Open Fullscreen Modal
  // ===============================
  const handleOpenModal = useCallback(
    (pageIndex: number, tileIndex: number) => {
      // Calculate actual item index in flat sequence
      const flatItems = pages.flatMap((p) => [
        p.left,
        p.rightTop,
        p.rightBottom,
      ]);

      const absoluteIndex = pageIndex * 3 + tileIndex;

      setModalStartIndex(absoluteIndex);
      setModalVisible(true);
    },
    [pages]
  );

  // ===============================
  // Render Page
  // ===============================
  const renderItem = useCallback(
    ({ item, index }: { item: PageLayout; index: number }) => {
      return (
        <GalleryPage
          layout={item}
          index={index}
          visibleIndex={currentIndex}
          onPressTile={(tileIndex) =>
            handleOpenModal(index, tileIndex)
          }
        />
      );
    },
    [currentIndex, handleOpenModal]
  );

  // ===============================
  // getItemLayout (performance)
  // ===============================
  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: SCREEN_WIDTH,
      offset: SCREEN_WIDTH * index,
      index,
    }),
    []
  );

  // ===============================
  // Loading / Error
  // ===============================
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  // ===============================
  // MAIN RENDER
  // ===============================
  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={pages}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        windowSize={5}
        initialNumToRender={3}
        maxToRenderPerBatch={3}
        removeClippedSubviews
        getItemLayout={getItemLayout}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
        
      />

      {/* Page Indicator */}
      <PageIndicator total={pages.length} current={currentIndex} />

      {/* Scroll Nudge (Page 1 only) */}
      {showNudge && currentIndex === 0 && pages.length > 1 && (
        <ScrollNudge onPress={handleNudgePress} />
      )}

      {/* Fullscreen Modal */}
      <FullScreenCarousel
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        items={pages.flatMap((p) => [
          p.left,
          p.rightTop,
          p.rightBottom,
        ])}
        startIndex={modalStartIndex}
      />
    </View>
  );
};

export default SmartHeroGallery;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});