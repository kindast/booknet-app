import {
  View,
  ImageBackground,
  Text,
  TouchableOpacity,
  ViewStyle,
  ImageStyle,
} from "react-native";
import { API_BASE_URL, COLORS, FONT } from "../../constants";
import { GenreDto } from "../../api/dto/genre/genre.dto";

interface GenreCardProps {
  genre: GenreDto;
  style: ImageStyle;
  onPress: () => void;
}

export default function GenreCard({ genre, style, onPress }: GenreCardProps) {
  return (
    <TouchableOpacity onPress={onPress}>
      <ImageBackground
        source={{
          uri: API_BASE_URL + genre.image,
        }}
        style={{
          resizeMode: "center",
          ...style,
        }}
        imageStyle={{ borderRadius: 11 }}
      >
        <View
          style={{
            justifyContent: "flex-end",
            flex: 1,
          }}
        >
          <Text
            adjustsFontSizeToFit
            style={{
              fontFamily: FONT.bold,
              fontSize: 16,
              color: COLORS.white,
              marginBottom: 8,
              marginLeft: 12,
              marginRight: 12,
            }}
          >
            {genre.name}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}
