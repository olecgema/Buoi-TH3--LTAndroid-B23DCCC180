import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
  StyleSheet,
  Keyboard,
} from "react-native";
import axios from "axios";

const API_KEY = "9a7f2616a2041e5ee9b45aacfe30ff17"; // Thay bằng key thật của bạn
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập tên thành phố");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);
    Keyboard.dismiss();

    try {
      const response = await axios.get(API_URL, {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric", // Nhiệt độ theo °C
          lang: "vi",      // Mô tả bằng tiếng Việt
        },
      });

      setWeather(response.data);
      setError("");
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError("Không tìm thấy thành phố này");
      } else {
        setError("Lỗi kết nối. Vui lòng thử lại!");
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dự báo thời tiết</Text>

      {/* Ô nhập thành phố */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên thành phố (vd: Hanoi)"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={fetchWeather}
          autoCapitalize="words"
        />
        <TouchableOpacity style={styles.searchButton} onPress={fetchWeather}>
          <Text style={styles.searchText}>Tìm</Text>
        </TouchableOpacity>
      </View>

      {/* Trạng thái Loading */}
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#0984e3" />
          <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
        </View>
      )}

      {/* Lỗi */}
      {error !== "" && !loading && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Kết quả thời tiết */}
      {weather && !loading && (
        <View style={styles.weatherContainer}>
          <Text style={styles.cityName}>{weather.name}, {weather.sys.country}</Text>
          
          <Image
            source={{ uri: getWeatherIcon(weather.weather[0].icon) }}
            style={styles.weatherIcon}
          />

          <Text style={styles.temperature}>{Math.round(weather.main.temp)}°C</Text>
          
          <Text style={styles.description}>
            {weather.weather[0].description.charAt(0).toUpperCase() +
              weather.weather[0].description.slice(1)}
          </Text>

          <View style={styles.details}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Độ ẩm</Text>
              <Text style={styles.detailValue}>{weather.main.humidity}%</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Cảm giác</Text>
              <Text style={styles.detailValue}>{Math.round(weather.main.feels_like)}°C</Text>
            </View>
          </View>
        </View>
      )}

      {/* Gợi ý khi chưa tìm */}
      {!weather && !loading && !error && (
        <Text style={styles.hint}>Nhập tên thành phố để xem thời tiết</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f8ff",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#2d3436",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: "#0984e3",
    paddingHorizontal: 20,
    justifyContent: "center",
    borderRadius: 12,
    marginLeft: 10,
  },
  searchText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  loading: {
    alignItems: "center",
    marginTop: 50,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#636e72",
  },
  errorContainer: {
    backgroundColor: "#ff7675",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  errorText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  weatherContainer: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  cityName: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2d3436",
    marginBottom: 10,
  },
  weatherIcon: {
    width: 120,
    height: 120,
    marginVertical: 10,
  },
  temperature: {
    fontSize: 64,
    fontWeight: "300",
    color: "#2d3436",
  },
  description: {
    fontSize: 20,
    color: "#636e72",
    marginVertical: 10,
    textAlign: "center",
  },
  details: {
    flexDirection: "row",
    marginTop: 20,
    gap: 40,
  },
  detailItem: {
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 14,
    color: "#888",
  },
  detailValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2d3436",
    marginTop: 4,
  },
  hint: {
    textAlign: "center",
    color: "#95a5a6",
    fontSize: 16,
    fontStyle: "italic",
  },
});