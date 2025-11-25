import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function App() {
  const products = [
    { id: 1, name: 'เมาส์เกมมิ่ง RGB', price: '฿590' },
    { id: 2, name: 'คีย์บอร์ด Mechanical Blue Switch', price: '฿1290' },
    { id: 3, name: 'หูฟัง Bluetooth 5.3', price: '฿799' },
    { id: 4, name: 'สายชาร์จ Type-C 100W', price: '฿199' },
    { id: 5, name: 'พาวเวอร์แบงก์ 20000mAh', price: '฿690' },
    { id: 6, name: 'แฟลชไดรฟ์ 64GB', price: '฿250' },
    { id: 7, name: 'แผ่นรองเมาส์ XL', price: '฿350' },
    { id: 8, name: 'USB Hub 4-Port 3.0', price: '฿320' },
    { id: 9, name: 'ไวไฟเราเตอร์ Dual-Band', price: '฿1290' },
    { id: 10, name: 'Webcam Full HD 1080p', price: '฿890' },
    { id: 11, name: 'เคสคอม ATX ฝาใส', price: '฿1590' },
    { id: 12, name: 'พัดลมเคส RGB (แพ็ค 3 ตัว)', price: '฿590' },
    { id: 13, name: 'MicroSD 128GB', price: '฿390' },
    { id: 14, name: 'ที่วางโน้ตบุ๊ก ปรับระดับได้', price: '฿450' },
    { id: 15, name: 'แผงจ่ายไฟ Surge Protection', price: '฿399' },
    { id: 16, name: 'HDMI Cable 4K', price: '฿180' },
    { id: 17, name: 'Speakers USB Mini', price: '฿299' },
    { id: 18, name: 'SSD SATA 512GB', price: '฿850' },
    { id: 19, name: 'จอคอม 24 นิ้ว 144Hz', price: '฿3290' },
    { id: 20, name: 'เก้าอี้เกมมิ่ง', price: '฿2590' },
  ];

  return (
    <View style={{ flex: 1, alignItems: "center", backgroundColor: "#f4f6f8" }}>
      <Text style={styles.storeName}>IT STORE</Text>
      <Text style={styles.count}>มีสินค้าทั้งหมด 20 ชิ้น</Text>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.grid}>
          {products.map((p) => (
            <View style={styles.card} key={p.id}>
              <View style={styles.circle} />
              <Text style={styles.title} numberOfLines={2}>
                {p.name}
              </Text>
              <Text style={styles.price}>{p.price}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
  width: "18%",
  backgroundColor: "#ffffff",
  borderRadius: 16,
  paddingVertical: 14,
  paddingHorizontal: 6,
  margin: 6,
  alignItems: "center",

  // 🔵 ใช้ boxShadow แบบใหม่
  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",

  borderWidth: 1,
  borderColor: "#e5e7eb",
},

  circle: {
    width: 55,
    height: 55,
    borderRadius: 999,
    backgroundColor: "#e9eef2",
    marginBottom: 10,
  },
  title: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
    textAlign: "center",
    marginBottom: 4,
  },
  price: {
    fontSize: 12,
    color: "#4b5563",
    fontWeight: "500",
  },
  storeName: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1f3c88",
    marginTop: 20,
    marginBottom: 2,
  },
  count: {
    fontSize: 14,
    color: "#4a5568",
    marginBottom: 15,
  },
});
