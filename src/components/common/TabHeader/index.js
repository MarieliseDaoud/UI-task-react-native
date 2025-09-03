import React from "react";
import { View } from "react-native";
import styles from "./styles";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../../../config/colors";
import Icon from "../Icon";
import Text from "../Text";

const TabHeader = ({ title, route, removeBack, ...props }) => {
  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: useSafeAreaInsets().top + 20,
          paddingBottom: 20,
          flexDirection: "row",
        },
      ]}
    >
      <View style={styles.left}>
        <View style={styles.menu}>
          <Icon
            lib="MC"
            name="menu"
            size={24}
            color={colors.white.normal.default}
          />
        </View>
        <View style={{}}>
          <Text fontSize={12} weight="bold" color={colors.grey.normal.active}>
            CURRENT LOCATION
          </Text>
          <View style={styles.location}>
            <Text>15, James Street</Text>
            <Icon
              lib="EN"
              name="chevron-down"
              size={20}
              color={colors.green.dark.active}
            />
          </View>
        </View>
      </View>

      <View style={styles.right}>
        <Icon lib="OC" name="bell" size={24} color={colors.green.dark.active} />
      </View>
    </View>
  );
};

export default TabHeader;
