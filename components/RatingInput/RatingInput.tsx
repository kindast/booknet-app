import { View } from "react-native";
import StarButton from "./StarButton";

interface RatingInputProps {
  rateStars: number;
  setRateStars: (index: number) => void;
  isDarkMode: boolean;
}

const RatingInput = ({
  rateStars,
  setRateStars,
  isDarkMode,
}: RatingInputProps) => {
  return (
    <View style={{ flexDirection: "row", gap: 20, marginTop: 15 }}>
      {[1, 2, 3, 4, 5].map((index) => (
        <StarButton
          key={index}
          index={index}
          rateStars={rateStars}
          setRateStars={setRateStars}
          isDarkMode={isDarkMode}
        />
      ))}
    </View>
  );
};

export default RatingInput;
