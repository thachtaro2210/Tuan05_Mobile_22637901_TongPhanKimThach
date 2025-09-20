import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import group10 from "../assets/Group10.png";
import group2 from "../assets/Group2.png";
import vector from "../assets/Vector.png";
import vector1 from "../assets/vector1.png";
import group from "../assets/Group.png";

export default function ProductView() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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
        <ActivityIndicator size="large" color="blue" />
        <Text>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.img }} style={styles.image} />
      <Text style={styles.name} numberOfLines={2}>
        {item.name}
      </Text>
      <Text style={styles.price}>{item.price} vnd</Text>
      <Text style={styles.rating}>{item.decription}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* Back button */}
        <TouchableOpacity style={styles.backBtn}>
          <Text style={styles.headerIcon}>{"<"}</Text>
        </TouchableOpacity>

        {/* Search box */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Dây cáp usb"
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        {/* Right icons */}
        <View style={styles.rightIcons}>
          <TouchableOpacity>
            <Image source={group} style={styles.iconImage} />
          </TouchableOpacity>

          <TouchableOpacity style={{ marginLeft: 16 }}>
            <Image source={group2} style={styles.iconImageSmall} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Product list */}
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />

      <View style={{ paddingBottom: 80 }} />

      {/* Footer */}
      <View style={styles.footer}>
        <Image source={group10} style={{ width: 20, height: 20, tintColor: "#fff" }} />
        <Image source={vector} style={{ width: 22, height: 22, tintColor: "#fff" }} />
        <Image source={vector1} style={{ width: 22, height: 22, tintColor: "#fff" }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 10,
    paddingHorizontal: 5,
    backgroundColor: "#f9f9f9",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 8,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
    elevation: 3,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    marginBottom: 8,
  },
  name: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 5,
    textAlign: "center",
  },
  header: {
    backgroundColor: "#00BFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    height: 50,
  },
  backBtn: {
    marginRight: 8,
  },
  headerIcon: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  searchBox: {
    flex: 1,
    marginHorizontal: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
    height: 36,
    justifyContent: "center",
  },
  input: {
    fontSize: 14,
    color: "#000",
  },
  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  iconImage: {
    width: 20,
    height: 20,
    tintColor: "#fff",
    resizeMode: "contain",
  },
  iconImageSmall: {
    width: 18,
    height: 18,
    tintColor: "#fff",
    resizeMode: "contain",
  },
  price: {
    color: "green",
    fontSize: 13,
    marginBottom: 3,
  },
  rating: {
    fontSize: 12,
    color: "gray",
  },
  footer: {
    backgroundColor: "#00BFFF",
    height: 55,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
});
