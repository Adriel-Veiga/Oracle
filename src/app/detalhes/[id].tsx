import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../../theme/colors";
import { formatDate } from "../../utils/date";
import { decodeUrlParam, isHttpUrl } from "../../utils/url";

function getSingleParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export default function Details() {
  const params = useLocalSearchParams();
  const title = getSingleParam(params.title);
  const description = getSingleParam(params.description);
  const image = getSingleParam(params.image);
  const source = getSingleParam(params.source);
  const date = getSingleParam(params.date);
  const articleUrl = decodeUrlParam(getSingleParam(params.id));
  const [imageFailed, setImageFailed] = useState(false);
  const formattedDate = formatDate(date);
  const meta = [source, formattedDate].filter(Boolean).join(" · ");

  async function handleOpenArticle() {
    if (!isHttpUrl(articleUrl)) {
      Alert.alert("Erro", "Link da notícia inválido.");
      return;
    }

    try {
      const canOpen = await Linking.canOpenURL(articleUrl);

      if (!canOpen) {
        throw new Error("URL não suportada pelo dispositivo.");
      }

      await Linking.openURL(articleUrl);
    } catch (openError: unknown) {
      const message =
        openError instanceof Error
          ? openError.message
          : "Não foi possível abrir a notícia.";
      Alert.alert("Erro", message);
    }
  }

  return (
    <ScrollView style={styles.container}>
      {image && !imageFailed ? (
        <Image
          source={{ uri: image }}
          style={styles.image}
          onError={() => setImageFailed(true)}
        />
      ) : null}

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>{meta}</Text>

        {description ? (
          <Text style={styles.description}>{description}</Text>
        ) : null}

        {isHttpUrl(articleUrl) ? (
          <TouchableOpacity style={styles.button} onPress={handleOpenArticle}>
            <Text style={styles.buttonText}>Ler notícia completa</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  image: { width: "100%", height: 220 },
  content: { padding: 16 },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 6,
  },
  meta: { fontSize: 12, color: colors.secondaryText, marginBottom: 12 },
  description: {
    fontSize: 14,
    color: colors.secondaryText,
    lineHeight: 20,
    marginBottom: 20,
  },
  button: {
    backgroundColor: colors.accent,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: colors.white, fontWeight: "600" },
});
