import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import NewsCard from "../../components/NewsCard";
import { useFavorites } from "../../context/FavoritesContext";
import { colors } from "../../theme/colors";

export default function Favorites() {
  const { favorites, isLoading, error } = useFavorites();

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (favorites.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>
          Você ainda não tem notícias favoritas.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={favorites}
      keyExtractor={(item) => item.url}
      renderItem={({ item }) => <NewsCard article={item} />}
      contentContainerStyle={{ paddingTop: 12 }}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  emptyText: {
    color: colors.secondaryText,
  },
  errorText: {
    color: colors.text,
    marginHorizontal: 24,
    textAlign: "center",
  },
});
