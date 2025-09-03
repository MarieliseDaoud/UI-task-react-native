import React from "react";
import { ScrollView, View, StyleSheet, Dimensions } from "react-native";
import colors from "../../../config/colors";
import LinearScrollView from "../../../components/common/LinearScrollView";
import Text from "../../../components/common/Text";
import ImageCarousel from "../../../components/ImagesCarousel";
import styles from "./styles";
import Icon from "../../../components/common/Icon";
import BookingList from "../../../components/Bookings";
export default function HomeScreen() {
  return (
    <LinearScrollView>
      <View style={{ paddingHorizontal: 20 }}>
        <ImageCarousel />
        <View style={styles.greenView}>
          <Text color={colors.green.dark.active} weight="bold" fontSize={14}>
            MAR7ABA JAMES 👋
          </Text>
          <View style={styles.rowGap}>
            <View style={styles.box}>
              <Text
                fontSize={35}
                color={colors.green.dark.active}
                weight="bold"
              >
                4.5
              </Text>
              <Text fontSize={13} color={colors.grey.normal.active}>
                Rating
              </Text>
            </View>
            <View
              style={[
                styles.box,
                { backgroundColor: colors.green.light.hover },
              ]}
            >
              <Text
                fontSize={35}
                color={colors.green.dark.active}
                weight="bold"
              >
                98
              </Text>
              <Text fontSize={13} color={colors.grey.normal.active}>
                Total Bookings
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.row}>
          <Text fontSize={20} weight="bold">
            Upcoming Bookings
          </Text>
          <View style={styles.circle}>
            <Icon
              lib="FE"
              name="arrow-right"
              size={20}
              color={colors.white.normal.default}
            />
          </View>
        </View>
      </View>
      <BookingList />
      <View style={{ paddingHorizontal: 20 }}>
        <View style={[styles.whiteCard, { gap: 5 }]}>
          <Text fontSize={16} weight="bold">
            Your Services
          </Text>
          <Text fontSize={14} color={colors.grey.normal.active}>
            You do not have any services at the moment
          </Text>
          <Text fontSize={14} weight="bold" color={colors.green.normal.default}>
            + Add a Service
          </Text>
        </View>
      </View>
    </LinearScrollView>
  );
}
