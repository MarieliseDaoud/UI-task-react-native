import { Dimensions, StyleSheet } from "react-native";
import colors from "../../config/colors";
const { width: screenWidth } = Dimensions.get("window");

const styles = StyleSheet.create({
  greenView: {
    borderRadius: 12,
    backgroundColor: colors.green.light.default,
    padding: 20,
    marginVertical: 20,
    gap: 20,
    boxShadow: "0px 0px 4px rgba(189, 189, 206, 0.4)",
  },
  box: {
    flex: 1,
    backgroundColor: colors.white.normal.default,
    padding: 10,
    borderRadius: 12,
  },
  rowGap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  circle: {
    backgroundColor: colors.green.dark.active,
    justifyContent: "center",
    padding: 5,
    borderRadius: 180,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  whiteCard: {
    backgroundColor: colors.white.normal.default,
    borderRadius: 12,
    boxShadow: "0px 0px 4px rgba(189, 189, 206, 0.4)",
    padding: 10,
    marginTop: 15,
    gap: 15,
    width: screenWidth / 1.2,
  },
  iconCircle: {
    justifyContent: "center",
    borderRadius: 180,
    padding: 14,
    boxShadow: "0px 0px 4px rgba(189, 189, 206, 0.4)",
  },
  smallBox: {
    padding: 10,
    backgroundColor: colors.green.light.active,
    justifyContent: "center",
    borderRadius: 5,
  },
});

export default styles;
