import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import NewsCard from "../../components/NewsCard";
import { searchNews, type NewsArticle } from "../../services/newsApi";
import { colors } from "../../theme/colors";

const CATEGORIES = [
  { label: "Geral", value: undefined },
  { label: "Tecnologia", value: "technology" },
  { label: "Esportes", value: "sports" },
  { label: "Negócios", value: "business" },
  { label: "Saúde", value: "health" },
  { label: "Entretenimento", value: "entertainment" },
];

export default function Home() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    const debounce = setTimeout(() => {
      searchNews(activeCategory, searchQuery, controller.signal)
        .then((data) => {
          if (!controller.signal.aborted) {
            setArticles(data);
          }
        })
        .catch((searchError: unknown) => {
          if (!controller.signal.aborted) {
            setError(
              searchError instanceof Error
                ? searchError.message
                : "Erro ao buscar notícias.",
            );
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            setIsLoading(false);
          }
        });
    }, 500);

    return () => {
      clearTimeout(debounce);
      controller.abort();
    };
  }, [activeCategory, searchQuery]);

  const showInitialLoading = isLoading && articles.length === 0;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar notícias..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholderTextColor={colors.secondaryText}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsContainer}
      >
        {CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category.label}
            style={[
              styles.chip,
              activeCategory === category.value && styles.activeChip,
            ]}
            onPress={() => setActiveCategory(category.value)}
          >
            <Text
              style={[
                styles.chipText,
                activeCategory === category.value && styles.activeChipText,
              ]}
            >
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {showInitialLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.accent} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={{ color: colors.text }}>{error}</Text>
        </View>
      ) : articles.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: colors.text }}>
            Nenhuma notícia encontrada.
          </Text>
        </View>
      ) : (
        <FlatList
          style={{ backgroundColor: colors.background }}
          data={articles}
          keyExtractor={(item, index) => `${item.url}-${index}`}
          renderItem={({ item }) => <NewsCard article={item} />}
          contentContainerStyle={{ paddingTop: 12 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  input: {
    margin: 12,
    padding: 10,
    borderRadius: 8,
    backgroundColor: colors.cardBackground,
    color: colors.text,
    fontSize: 14,
  },
  chipsContainer: {
    paddingHorizontal: 12,
    maxHeight: 40,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: colors.cardBackground,
    marginRight: 8,
    height: 32,
  },
  activeChip: {
    backgroundColor: colors.accent,
  },
  chipText: {
    fontSize: 12,
    color: colors.secondaryText,
  },
  activeChipText: {
    color: colors.white,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
});
