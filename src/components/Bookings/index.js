import { View, FlatList, ScrollView } from "react-native";
import Icon from "../common/Icon";
import Text from "../common/Text";
import styles from "./styles";
import colors from "../../config/colors";

const bookings = [
  {
    id: "1",
    title: "AC Installation",
    bookingId: "#123456",
    date: "09 Dec, 8:00-9:00 AM",
    client: "John Doe",
  },
  {
    id: "2",
    title: "Washing Machine Repair",
    bookingId: "#654321",
    date: "10 Dec, 2:00-3:00 PM",
    client: "Jane Smith",
  },
  {
    id: "3",
    title: "Fridge Maintenance",
    bookingId: "#789012",
    date: "12 Dec, 10:00-11:00 AM",
    client: "Mark Wilson",
  },
];

const BookingCard = ({ item }) => (
  <View style={styles.whiteCard}>
    <View style={styles.row}>
      <View style={styles.rowGap}>
        <View style={styles.iconCircle}>
          <Icon lib="EN" name="archive" size={20} color={colors.green.dark.active} />
        </View>
        <View style={{ gap: 5 }}>
          <Text fontSize={16} weight="bold">{item.title}</Text>
          <Text fontSize={14} color={colors.grey.normal.default}>
            Booking ID: {item.bookingId}
          </Text>
        </View>
      </View>
      <Icon lib="EN" name="chevron-right" size={20} color={colors.green.dark.active} />
    </View>

    <View style={{ borderWidth: 0.5, borderColor: colors.grey.light.default }} />

    <View style={styles.row}>
      <View style={styles.rowGap}>
        <View style={styles.iconCircle}>
          <Icon lib="EN" name="calendar" size={20} color={colors.grey.normal.active} />
        </View>
        <View style={{ gap: 5 }}>
          <Text fontSize={14} color={colors.grey.normal.active}>Date & Time</Text>
          <Text fontSize={14} weight="bold" color={colors.green.normal.default}>
            {item.date}
          </Text>
        </View>
      </View>
    </View>

    <View style={styles.row}>
      <View style={styles.rowGap}>
        <View style={styles.iconCircle}>
          <Icon lib="EN" name="user" size={20} color={colors.green.dark.active} />
        </View>
        <View style={{ gap: 5 }}>
          <Text fontSize={14} color={colors.grey.normal.active}>Client</Text>
          <Text fontSize={14} weight="bold">{item.client}</Text>
        </View>
      </View>
      <View style={styles.rowGap}>
        <View style={styles.smallBox}>
          <Icon lib="IO" name="call-outline" size={20} color={colors.green.dark.active} />
        </View>
        <View style={[styles.smallBox, { backgroundColor: colors.green.dark.active }]}>
          <Icon lib="IO" name="chatbox-ellipses-outline" size={20} color={colors.green.light.active} />
        </View>
      </View>
    </View>
  </View>
);

export default function BookingList() {
  return (
    <FlatList
      horizontal
      data={bookings}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <BookingCard item={item} />}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 12,paddingHorizontal:20 }}
    />
  );
}
