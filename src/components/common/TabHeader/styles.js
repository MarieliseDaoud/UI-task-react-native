import { StyleSheet } from "react-native";
import colors from "../../../config/colors";

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white.normal.default,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    boxShadow: "0px 0px 3px rgba(189, 189, 206, 1)",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    minWidth: 100,
    height: "100%",
    gap: 10,
  },
  right: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    minWidth: 100,
    height: "100%",
  },
  menu: {
    backgroundColor: colors.green.dark.active,
    padding: 8,
    borderRadius: 5,
  },
  leftBackWrapper: { flexDirection: "row", flexGrow: 1 },
  location: {
    flexDirection: "row",
    gap: 2,
    alignItems: "center",
  },
});

export default styles;
