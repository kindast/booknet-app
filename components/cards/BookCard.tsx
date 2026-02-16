import { Image, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { API_BASE_URL, COLORS, FONT, icons } from "../../constants";
import { BookDto } from "../../api/dto/book/book.dto";
import useSettingsStore from "../../store/settingsStore";

interface BookCardProps {
  book: BookDto;
  onPress: () => void;
  style?: ViewStyle;
}

export default function BookCard({ book, onPress, style }: BookCardProps) {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ width: 180, ...style }}>
        <Image
          source={{
            uri: API_BASE_URL + book.coverUrl,
          }}
          style={{
            width: 180,
            height: 280,
            resizeMode: "stretch",
            borderRadius: 11,
            backgroundColor: isDarkMode ? "#e0e0e2" : "#767575",
          }}
        />
        <Text
          numberOfLines={2}
          style={{
            fontSize: 18,
            fontFamily: FONT.bold,
            color: isDarkMode ? COLORS.white : COLORS.black,
            marginTop: 8,
          }}
        >
          {book.title}
        </Text>
        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 5 }}
        >
          <Image
            source={isDarkMode ? icons.starLight : icons.star}
            style={{ width: 14, height: 14 }}
          />
          <Text
            style={{
              color: isDarkMode ? "#e0e0e2" : "#767575",
              fontSize: 14,
              fontFamily: FONT.bold,
              marginLeft: 8,
            }}
          >
            {book.rating}
          </Text>
          <Text
            style={{
              color: isDarkMode ? "#e0e0e2" : "#767575",
              fontSize: 14,
              fontFamily: FONT.bold,
              marginLeft: 14,
            }}
          >
            {book.price}₽
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
