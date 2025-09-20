import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from 'react-native';
import group10 from '../assets/Group10.png';
import vector from '../assets/Vector.png';
import vector1 from '../assets/vector1.png';
import group from '../assets/Group.png';
interface Product {
  id: string;
  name: string;
  shop: string;
  img: string;
}

const ChatScreen = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://67c83bfc0acf98d0708585e6.mockapi.io/product')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.productContainer}>
      <Image source={{ uri: item.img }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.shopName}>Shop {item.shop}</Text>
      </View>
      <TouchableOpacity style={styles.chatButton}>
        <Text style={styles.chatButtonText}>Chat</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#00BFFF" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Text style={styles.headerIcon}>back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chat</Text>
        <TouchableOpacity>
          <Text style={styles.headerIcon}>
            <Image source={group} style={{ width: 18, height: 19 }} />
          </Text>
        </TouchableOpacity>
      </View>

      {/* KHUNG THÔNG BÁO */}
     
      <View style={styles.messageBox}>
        <Text style={styles.messageText}>
          Bạn có thắc mắc với sản phẩm vừa xem. Đừng ngại chat với shop!
        </Text>
     

      </View>
 
   
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
       
       
      />
     <View style = {{paddingBottom:80}}>
      </View>
      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerIcon}>
         <Image source={group10} style={{ width: 14, height: 14 }} />
        </Text>
        <Text style={styles.footerIcon}>
        <Image source={vector} style={{ width: 18, height: 18 }} />
        </Text>
        <Text style={styles.footerIcon}>
          <Image source={vector1} style={{ width: 18, height: 18 }} />
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },


  header: {
    backgroundColor: '#00BFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    height: 50,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerIcon: {
    color: '#fff',
    fontSize: 20,
  },


  messageBox: {
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#000',
    backgroundColor: '#fff',
    borderRadius: 5,
    
  },
  messageText: {
    fontSize: 14,
    color: '#000',
  },


  productContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',

  },
  productImage: {
    width: 60,
    height: 60,
    marginRight: 10,
    resizeMode: 'contain',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  shopName: {
    color: 'red',
    marginTop: 4,
  },
  chatButton: {
    backgroundColor: '#FF0000',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 4,
  },
  chatButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  footer: {
  backgroundColor: '#00BFFF',
  height: 50,
  flexDirection: 'row',
  justifyContent: 'space-evenly',
  alignItems: 'center',
  position: 'relative',  
  bottom: 10,
  left: 0,
  right: 0,
  zIndex: 20,
 
},
  footerIcon: {
    fontSize: 22,
    color: '#fff',
  },
});

export default ChatScreen;
