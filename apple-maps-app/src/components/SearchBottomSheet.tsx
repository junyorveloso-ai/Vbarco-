import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { BlurView } from 'expo-blur';
import { Place, mockPlaces } from '../data/mockPlaces';

interface SearchBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheet>;
  onPlaceSelect: (place: Place) => void;
}

const SearchBottomSheet: React.FC<SearchBottomSheetProps> = ({
  bottomSheetRef,
  onPlaceSelect,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Snap points: 18% (recolhido), 45% (meio), 85% (expandido)
  const snapPoints = useMemo(() => ['18%', '45%', '85%'], []);

  // Filtrar lugares com base na busca
  const filteredPlaces = useMemo(() => {
    if (!searchQuery.trim()) {
      return mockPlaces;
    }
    return mockPlaces.filter(
      (place) =>
        place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        place.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        place.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handlePlacePress = useCallback(
    (place: Place) => {
      onPlaceSelect(place);
      setSearchQuery('');
    },
    [onPlaceSelect]
  );

  const renderPlaceItem = useCallback(
    ({ item }: { item: Place }) => (
      <TouchableOpacity
        style={styles.placeItem}
        onPress={() => handlePlacePress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.placeInfo}>
          <Text style={styles.placeName}>{item.name}</Text>
          <Text style={styles.placeAddress}>{item.address}</Text>
        </View>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
      </TouchableOpacity>
    ),
    [handlePlacePress]
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      enablePanDownToClose={false}
      handleIndicatorStyle={styles.handleIndicator}
      backgroundStyle={{ backgroundColor: 'transparent' }}
      handleStyle={styles.handleContainer}
    >
      <BottomSheetView style={styles.contentContainer}>
        <BlurView intensity={80} tint="light" style={styles.blurContainer}>
          {/* Search Input */}
          <View style={styles.searchContainer}>
            <BlurView intensity={60} tint="light" style={styles.searchInputBlur}>
              <View style={styles.searchInputWrapper}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Buscar"
                  placeholderTextColor="#8E8E93"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <Text style={styles.profileIcon}>JV</Text>
              </View>
            </BlurView>
          </View>

          {/* Results List */}
          {searchQuery.trim() !== '' && (
            <FlatList
              data={filteredPlaces}
              renderItem={renderPlaceItem}
              keyExtractor={(item) => item.id}
              style={styles.resultsList}
              contentContainerStyle={styles.resultsListContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            />
          )}

          {/* Empty state quando há busca sem resultados */}
          {searchQuery.trim() !== '' && filteredPlaces.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>Nenhum resultado encontrado</Text>
            </View>
          )}

          {/* Sugestões quando não há busca */}
          {searchQuery.trim() === '' && (
            <View style={styles.suggestionsContainer}>
              <Text style={styles.suggestionsTitle}>Locais próximos</Text>
              <FlatList
                data={mockPlaces.slice(0, 5)}
                renderItem={renderPlaceItem}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
              />
            </View>
          )}
        </BlurView>
      </BottomSheetView>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
  },
  blurContainer: {
    flex: 1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    paddingTop: 12,
  },
  handleContainer: {
    backgroundColor: 'transparent',
    paddingTop: 8,
  },
  handleIndicator: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    width: 36,
    height: 5,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  searchInputBlur: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 17,
    color: '#000',
    fontWeight: '400',
  },
  profileIcon: {
    fontSize: 14,
    fontWeight: '600',
    backgroundColor: '#007AFF',
    color: '#FFF',
    width: 32,
    height: 32,
    borderRadius: 16,
    textAlign: 'center',
    lineHeight: 32,
    overflow: 'hidden',
  },
  resultsList: {
    flex: 1,
  },
  resultsListContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  placeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  placeInfo: {
    flex: 1,
    marginRight: 12,
  },
  placeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  placeAddress: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '400',
  },
  categoryBadge: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '400',
  },
  suggestionsContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  suggestionsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
  },
});

export default SearchBottomSheet;
