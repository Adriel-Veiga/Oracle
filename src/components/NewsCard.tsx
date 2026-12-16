import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFavorites } from "../context/FavoritesContext";
import type { NewsArticle } from "../services/newsApi";
import { colors } from "../theme/colors";
import { formatDate } from "../utils/date";

interface Props {
  article: NewsArticle;
}

export default function NewsCard({ article }: Props) {
  const { isFavorite, isLoading, toggleFavorite } = useFavorites();
  const [imageFailed, setImageFailed] = useState(false);
  const encodedUrl = encodeURIComponent(article.url);
  const favorited = isFavorite(article.url);

  async function handleToggleFavorite() {
    try {
      await toggleFavorite(article);
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Não foi possível atualizar os favoritos.";
      Alert.alert("Erro", message);
    }
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/detalhes/[id]",
          params: {
            id: encodedUrl,
            title: article.title,
            description: article.description,
            image: article.urlToImage,
            source: article.source.name,
            date: article.publishedAt,
          },
        })
      }
    >
      {article.urlToImage && !imageFailed ? (
        <Image
          source={{ uri: article.urlToImage }}
          style={styles.image}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <View style={[styles.image, styles.emptyImage]} />
      )}

      <TouchableOpacity
        style={styles.star}
        onPress={handleToggleFavorite}
        disabled={isLoading}
      >
        <Ionicons
          name={favorited ? "star" : "star-outline"}
          size={20}
          color={favorited ? colors.accent : colors.white}
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={styles.meta}>
          {article.source.name} · {formatDate(article.publishedAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    marginBottom: 12,
    marginHorizontal: 12,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 140,
  },
  emptyImage: {
    backgroundColor: "#12303d",
  },
  star: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
    padding: 6,
  },
  content: {
    padding: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
    color: colors.text,
  },
  meta: {
    fontSize: 11,
    color: colors.secondaryText,
  },
});
