import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { PageLayout } from "../types/gallery";
import MediaTile from "./MediaTile";

const { width } = Dimensions.get("window");


type Props = {
  layout: PageLayout;
  index: number;
  visibleIndex: number;
  onPressTile: (tileIndex: number) => void;
};

const GalleryPage: React.FC<Props> = ({
  layout,
  index,
  visibleIndex,
  onPressTile,
}) => {
  const isVisible = index === visibleIndex;

  return (
    <View style={[styles.container, { width }]}>
      {/* LEFT COLUMN */}
      <View style={styles.left}>
        <MediaTile
          item={layout.left}
          isVisible={isVisible}
          onPress={() => onPressTile(0)}
        />
      </View>

      {/* RIGHT COLUMN */}
      <View style={styles.right}>
        <MediaTile
          item={layout.rightTop}
          isVisible={isVisible}
          onPress={() => onPressTile(1)}
        />
        <MediaTile
          item={layout.rightBottom}
          isVisible={isVisible}
          onPress={() => onPressTile(2)}
        />
      </View>
    </View>
  );
};

export default React.memo(GalleryPage);

const styles = StyleSheet.create({
  container: {
    flex: 1,               // 🔥 Full height
    flexDirection: "row",
  },
  left: {
    flex: 1,
    marginRight: 5,
  },
  right: {
    flex: 1,
    justifyContent: "space-between",
  },
});