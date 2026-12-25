
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Callout, Marker } from 'react-native-maps';
import { CAFES } from '../data/cafes';
import useUserLocation from '../hooks/useUserLocation';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { TabParamList } from '../types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type MapProps = BottomTabScreenProps<TabParamList, 'Map'>;

const FALLBACK = {
  latitude: 10.4602,
  longitude: 105.6331,
};

export default function MapScreen({ navigation }: MapProps) {
  const { coords, status } = useUserLocation();
  const center = coords ?? FALLBACK;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: center.latitude,
          longitude: center.longitude,
          latitudeDelta: 0.07,
          longitudeDelta: 0.07,
        }}
        showsUserLocation={status === 'granted'}
        showsMyLocationButton
        showsCompass
      >
        {/* Vị trí hiện tại */}
        <Marker
          coordinate={center}
          pinColor="#E7549A"
        >
          <Callout>
            <Text>📍 Vị trí hiện tại của bạn</Text>
          </Callout>
        </Marker>

        {/* Danh sách quán cà phê */}
        {CAFES.map((cafe) => (
          <Marker
            key={cafe.id}
            coordinate={{
              latitude: cafe.lat,
              longitude: cafe.lng,
            }}
            pinColor="#E7549A"
          >
            <Callout tooltip={false}>
              <View style={styles.callout}>
                <Text style={styles.cafeName}>
                  ☕ {cafe.name}
                </Text>

                <Text style={styles.address}>
                  {cafe.address}
                </Text>

                <Text style={styles.rating}>
                  ⭐ {cafe.rating} / 5
                </Text>

                <Text style={styles.desc}>
                  {cafe.desc}
                </Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {/* Tiêu đề bản đồ */}
      <View style={styles.header}>
        <Text style={styles.title}>
          📍 Bản đồ cà phê gần tôi
        </Text>

        <Text style={styles.subtitle}>
          {status === 'granted'
            ? 'Đã xác định vị trí của bạn'
            : 'Đang sử dụng vị trí mặc định'}
        </Text>

        <Text style={styles.count}>
          ☕ {CAFES.length} quán cà phê
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 60,
    left: 15,
    right: 15,
    backgroundColor: '#e0e8fc',
    padding: 15,
    borderRadius: 18,
    elevation: 5,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#E7549A',
  },
  subtitle: {
    marginTop: 5,
    fontSize: 14,
    color: '#777777',
  },
  count: {
    marginTop: 5,
    color: '#E7549A',
    fontWeight: '600',
  },
  callout: {
    width: 190,
    padding: 8,
  },
  cafeName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#E7549A',
  },
  address: {
    marginTop: 5,
    color: '#555555',
  },
  rating: {
    marginTop: 5,
    color: '#D69B22',
    fontWeight: 'bold',
  },
  desc: {
    marginTop: 5,
    fontSize: 12,
    color: '#666666',
  },
});
