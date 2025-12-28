import React, { useRef, useCallback } from 'react';
import { StyleSheet, View, StatusBar, Platform, TouchableOpacity, Text } from 'react-native';
import MapView, { PROVIDER_DEFAULT, MapPressEvent, Region } from 'react-native-maps';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet from '@gorhom/bottom-sheet';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import SearchBottomSheet from './src/components/SearchBottomSheet';
import { Place } from './src/data/mockPlaces';

const INITIAL_REGION: Region = {
  latitude: -23.5505,
  longitude: -46.6333,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

export default function App() {
  const mapRef = useRef<MapView>(null);
  const bottomSheetRef = useRef<BottomSheet>(null);

  // Centralizar mapa em um lugar selecionado
  const handlePlaceSelect = useCallback((place: Place) => {
    // Animar mapa para o local selecionado
    mapRef.current?.animateToRegion({
      latitude: place.coordinate.latitude,
      longitude: place.coordinate.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }, 1000);

    // Recolher bottom sheet para o estado "meio" (index 1)
    bottomSheetRef.current?.snapToIndex(1);
  }, []);

  // Toggle tipo de mapa (2D/3D) - futuro
  const handleMapTypeToggle = useCallback(() => {
    // Implementar toggle de tipo de mapa se necessário
  }, []);

  // Centralizar no usuário - futuro
  const handleRecenter = useCallback(() => {
    mapRef.current?.animateToRegion(INITIAL_REGION, 1000);
  }, []);

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />

        {/* Mapa em tela cheia */}
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_DEFAULT}
          initialRegion={INITIAL_REGION}
          showsUserLocation
          showsMyLocationButton={false}
          showsCompass={false}
          mapType="satellite"
        >
        </MapView>

        {/* Botões de controle do mapa (2D/Recentralizar) */}
        <SafeAreaView style={styles.mapControlsContainer} edges={['top', 'right']}>
          <View style={styles.mapControls}>
            <TouchableOpacity
              style={styles.mapControlButton}
              onPress={handleMapTypeToggle}
              activeOpacity={0.8}
            >
              <Text style={styles.mapControlText}>2D</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.mapControlButton}
              onPress={handleRecenter}
              activeOpacity={0.8}
            >
              <Text style={styles.mapControlIcon}>⌖</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>

        {/* Search Bottom Sheet */}
        <SearchBottomSheet
          bottomSheetRef={bottomSheetRef}
          onPlaceSelect={handlePlaceSelect}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  mapControlsContainer: {
    position: 'absolute',
    top: 0,
    right: 16,
  },
  mapControls: {
    marginTop: 8,
    gap: 12,
  },
  mapControlButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  mapControlText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  mapControlIcon: {
    fontSize: 20,
    color: '#000',
  },
});
