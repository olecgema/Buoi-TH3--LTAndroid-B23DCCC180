import React, { useState } from "react";
import {
  View,
  Image,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Dimensions,
  FlatList,
  SafeAreaView,
  Text,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Danh sách ảnh mẫu (Unsplash random)
const IMAGE_URLS = [
  "https://images.unsplash.com/photo-1506905925346-500db43c348e?w=800",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800",
  "https://images.unsplash.com/photo-1464863975140-65e62ce205f7?w=800",
  "https://images.unsplash.com/photo-1537513784458-8d02232c907c?w=800",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800",
  "https://images.unsplash.com/photo-1531427186611-ec5921f4da4d?w=800",
];

const COLUMNS = 3;
const SPACING = 2;
const ITEM_WIDTH = (SCREEN_WIDTH - SPACING * (COLUMNS + 1)) / COLUMNS;

export default function ImageGalleryApp() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openModal = (index: number) => {
    setSelectedIndex(index);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  // Vuốt trái/phải trong modal
  const translateX = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
    })
    .onEnd((e) => {
      const threshold = SCREEN_WIDTH * 0.3;
      if (Math.abs(e.translationX) > threshold) {
        if (e.translationX > 0 && selectedIndex > 0) {
          // Vuốt sang phải → ảnh trước
          runOnJS(setSelectedIndex)(selectedIndex - 1);
        } else if (e.translationX < 0 && selectedIndex < IMAGE_URLS.length - 1) {
          // Vuốt sang trái → ảnh sau
          runOnJS(setSelectedIndex)(selectedIndex + 1);
        }
      }
      translateX.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  // Render ảnh trong grid
  const renderGridItem = ({ item, index }: { item: string; index: number }) => (
    <TouchableOpacity
      style={styles.gridItem}
      onPress={() => openModal(index)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item }} style={styles.gridImage} resizeMode="cover" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Bộ sưu tập ảnh</Text>

      <FlatList
        data={IMAGE_URLS}
        renderItem={renderGridItem}
        keyExtractor={(_, index) => index.toString()}
        numColumns={COLUMNS}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Modal xem ảnh full */}
      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <View style={styles.modalBackground}>
          {/* Nút đóng */}
          <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>

          {/* Ảnh full + vuốt */}
          <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.fullImageContainer, animatedStyle]}>
              <Image
                source={{ uri: IMAGE_URLS[selectedIndex] }}
                style={styles.fullImage}
                resizeMode="contain"
              />
            </Animated.View>
          </GestureDetector>

          {/* Chỉ số ảnh */}
          <View style={styles.imageCounter}>
            <Text style={styles.counterText}>
              {selectedIndex + 1} / {IMAGE_URLS.length}
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#333",
  },
  gridContainer: { paddingHorizontal: SPACING },
  gridItem: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH,
    margin: SPACING / 2,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#eee",
  },
  gridImage: { width: "100%", height: "100%" },

  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  closeText: { color: "#fff", fontSize: 24, fontWeight: "bold" },

  fullImageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: SCREEN_WIDTH * 0.95,
    height: SCREEN_HEIGHT * 0.8,
  },

  imageCounter: {
    position: "absolute",
    bottom: 50,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  counterText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});