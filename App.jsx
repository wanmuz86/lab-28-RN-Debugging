import React, { useEffect, useState } from "react"
import {
  View,
  Text,
  Button,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native"

import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

// ✅ Correct API URL (used for Step 5 – Option A: Broken API URL)
const API_URL = "https://fakestoreapi.com/products?limit=5"

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [brokenMode, setBrokenMode] = useState(false) // toggles “intentional bug”

  // 👀 Extra state for Step 5 – Option B (Wrong state update)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    loadProducts()
  }, [brokenMode])

  async function loadProducts() {
    console.log("🔍 [LOAD] Fetching products… brokenMode =", brokenMode)
    setLoading(true)
    setError(null)

    try {
      // ✅ Normal URL
      let url = API_URL

      // 🐞 STEP 5 — OPTION A: Broken API URL
      // Turn ON "brokenMode" using the toggle button to simulate a bad endpoint.
      if (brokenMode) {
        // ❌ Intentional bug: invalid path
        url = "https://fakestoreapi.com/INVALID_ENDPOINT"
      }

      console.log("🌐 [LOAD] Using URL:", url)

      const response = await fetch(url)
      console.log("🌐 [LOAD] Status:", response.status)

      if (!response.ok) {
        throw new Error("Network response was not ok: " + response.status)
      }

      const data = await response.json()
      console.log("✅ [LOAD] Received items:", Array.isArray(data) ? data.length : "not an array")

      setProducts(Array.isArray(data) ? data : [])
    } catch (err) {
      console.log("❌ [ERROR] Failed to fetch products:", err)
      setError(err.message)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  // 🧪 STEP 5 — OPTION B: Wrong State Update (logic bug)
  function handleAddToCart() {
    console.log("🛒 [CART] Current cartCount =", cartCount)

    // ✅ Correct version:
    // const newCount = cartCount + 1

    // ❌ Intentional bug: uncomment this line for OPTION B
    // const newCount = cartCount + "1" // string concat instead of number add

    // ✅ Correct version (use this again when “fixing” the bug)
    const newCount = cartCount + 1

    console.log("🛒 [CART] New cartCount =", newCount)
    setCartCount(newCount)
  }

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>RM {item.price}</Text>
      <Button title="Add to Cart" onPress={handleAddToCart} />
    </View>
  )

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Lab 28: Debugging with React Native Debugger</Text>

      <View style={styles.row}>
        <Button title="Reload Products" onPress={loadProducts} />
        <View style={styles.spacer} />
        <Button
          title={brokenMode ? "Broken API: ON" : "Broken API: OFF"}
          color={brokenMode ? "#b00020" : "#007aff"}
          onPress={() => setBrokenMode((prev) => !prev)}
        />
      </View>

      <Text style={styles.info}>
        Cart Count: <Text style={styles.cartCount}>{cartCount}</Text>
      </Text>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text>Loading products…</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Open React Native Debugger to inspect logs, state, and network.
        </Text>
      </View>
    </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  spacer: {
    width: 8,
  },
  info: {
    marginBottom: 8,
  },
  cartCount: {
    fontWeight: "bold",
  },
  center: {
    alignItems: "center",
    marginTop: 20,
  },
  errorBox: {
    padding: 12,
    backgroundColor: "#ffe5e5",
    borderRadius: 6,
    marginTop: 10,
  },
  errorTitle: {
    fontWeight: "bold",
    marginBottom: 4,
    color: "#b00020",
  },
  errorText: {
    color: "#b00020",
  },
  list: {
    paddingVertical: 8,
  },
  item: {
    marginBottom: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#f4f4f4",
  },
  title: {
    fontWeight: "600",
    marginBottom: 4,
  },
  price: {
    marginBottom: 8,
  },
  footer: {
    marginTop: 12,
  },
  footerText: {
    fontSize: 12,
    color: "#555",
  },
})