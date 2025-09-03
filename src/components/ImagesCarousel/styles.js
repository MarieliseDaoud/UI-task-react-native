import { Dimensions, StyleSheet } from "react-native";
import colors from "../../config/colors";
const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  carousel: {
    height: screenHeight / 4,
  },
  image: {
    width: screenWidth - 40,
    height: screenHeight / 4,
    resizeMode: "cover",
    borderRadius: 12,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: colors.green.dark.active,
  },
  inactiveDot: {
    backgroundColor: colors.grey.light.default,
  },
});

export default styles;
