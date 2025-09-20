import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; // dùng icon đẹp

export default function GalleryApp() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isGrid, setIsGrid] = useState(true); // toggle List/Grid

  useEffect(() => {
    fetch("https://67c83bfc0acf98d0708585e6.mockapi.io/product")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#00BFFF" />
        <Text style={{ marginTop: 10, color: "#555" }}>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  // Render item cho List/Grid
  const renderItem = ({ item }: { item: any }) => (
    <View
      style={[
        styles.card,
        !isGrid && { flexDirection: "row", alignItems: "center" },
      ]}
    >
      <Image
        source={{ uri: item.img }}
        style={[styles.image, !isGrid && { marginRight: 12 }]}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.price}>{item.price} vnd</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {item.decription}
        </Text>
      </View>
    </View>
  );

  // Render horizontal highlight
  const renderHighlight = ({ item }: { item: any }) => (
    <View style={styles.highlightCard}>
      <Image source={{ uri: item.img }} style={styles.highlightImg} />
      <Text style={styles.highlightName} numberOfLines={1}>
        {item.name}
      </Text>
    </View>
  );

  return (
    <FlatList
      data={products}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      numColumns={isGrid ? 2 : 1}
      columnWrapperStyle={isGrid ? { justifyContent: "space-between" } : undefined}
      ListHeaderComponent={
        <>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Gallery App</Text>
            <TouchableOpacity onPress={() => setIsGrid(!isGrid)}>
              <Ionicons
                name={isGrid ? "list-outline" : "grid-outline"}
                size={24}
                color="#fff"
              />
            </TouchableOpacity>
          </View>

          {/* Tiêu đề + mô tả */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Danh sách sản phẩm</Text>
            <Text style={styles.sectionDesc}>
              Dưới đây là bộ sưu tập sản phẩm được tải từ API. Bạn có thể chuyển
              đổi giữa dạng danh sách và dạng lưới.
            </Text>
          </View>

          {/* Horizontal list */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sản phẩm nổi bật</Text>
            <FlatList
              data={products.slice(0, 6)}
              renderItem={renderHighlight}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
          </View>

          {/* Section title cho main list */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {isGrid ? "Hiển thị dạng lưới" : "Hiển thị dạng danh sách"}
            </Text>
          </View>
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // Header
  header: {
    backgroundColor: "#00BFFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },

  // Section
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#111",
  },
  sectionDesc: {
    fontSize: 14,
    color: "#555",
    marginBottom: 12,
  },

  // Card Grid/List
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    margin: 8,
    flex: 1,
    alignItems: "center",
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  price: {
    fontSize: 13,
    color: "green",
    marginBottom: 2,
  },
  desc: {
    fontSize: 12,
    color: "#666",
  },

  // Highlight list
  highlightCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginRight: 12,
    width: 120,
    elevation: 2,
    alignItems: "center",
  },
  highlightImg: {
    width: 80,
    height: 80,
    resizeMode: "contain",
    marginBottom: 6,
  },
  highlightName: {
    fontSize: 12,
    textAlign: "center",
    fontWeight: "500",
    color: "#333",
  },
});
