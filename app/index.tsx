import Ionicons from "@expo/vector-icons/Ionicons";
import React, { JSX, useMemo, useState } from "react";
import {
  FlatList,
  ListRenderItem,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

/* Types */
type Section = "Posts" | "Reposts" | "Tagged";

type CounterProps = { n: string; label: string };

type SegButtonProps = {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  active: boolean;
  onPress: () => void;
};

export default function App(): JSX.Element {
  const [active, setActive] = useState<Section>("Posts");

  const data: number[] = useMemo(
    () => Array.from({ length: 24 }, (_, i) => i),
    []
  );

  const palettes: Record<Section, string[]> = {
    Posts: ["#2a2a2a", "#333333", "#3b3b3b"],
    Reposts: ["#2f365f", "#3a4480", "#4653a1"],
    Tagged: ["#1f3b40", "#23484d", "#2b5a61"],
  };
  const colors: string[] = palettes[active];

  const renderItem: ListRenderItem<number> = ({ index }) => (
    <View style={[s.cell, { backgroundColor: colors[index % colors.length] }]} />
  );

  return (
    <SafeAreaView style={s.screen}>
      <FlatList
        data={data}
        keyExtractor={(i) => String(i)}
        numColumns={3}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 32 }}
        ListHeaderComponent={
          <>
            {/* Top Header */}
            <View style={s.header}>
              <Text style={s.username}>Alex Lupu</Text>
              <View style={s.rowEnd}>
                <Ionicons name="at-circle-outline" size={22} color="#fff" />
                <Ionicons
                  name="add-circle-outline"
                  size={22}
                  color="#fff"
                  style={{ marginLeft: 14 }}
                />
                <Ionicons
                  name="reorder-three-outline"
                  size={26}
                  color="#fff"
                  style={{ marginLeft: 14 }}
                />
              </View>
            </View>

            {/* Profile Summary */}
            <View style={s.summary}>
              <View style={s.storyPlaceholder} />
              <View style={s.counters}>
                <Counter n="24" label="posts" />
                <Counter n="10000" label="followers" />
                <Counter n="1" label="following" />
              </View>
            </View>

            {/* Action Buttons */}
            <View style={s.actionsRow}>
              <View style={s.action}>
                <Text style={s.actionText}>Edit profile</Text>
              </View>
              <View style={s.action}>
                <Text style={s.actionText}>Share profile</Text>
              </View>
              <View style={[s.action, s.square]}>
                <Ionicons name="person-add-outline" size={18} color="#fff" />
              </View>
            </View>

            {/* Section Tabs */}
            <View style={s.segment}>
              <SegButton
                icon="grid"
                label="Posts"
                active={active === "Posts"}
                onPress={() => setActive("Posts")}
              />
              <SegButton
                icon="repeat"
                label="Reposts"
                active={active === "Reposts"}
                onPress={() => setActive("Reposts")}
              />
              <SegButton
                icon="person"
                label="Tagged"
                active={active === "Tagged"}
                onPress={() => setActive("Tagged")}
              />
            </View>
          </>
        }
        removeClippedSubviews
        initialNumToRender={18}
        windowSize={7}
      />
    </SafeAreaView>
  );
}

/* Small Components */
function Counter({ n, label }: CounterProps): JSX.Element {
  return (
    <View style={{ alignItems: "center" }}>
      <Text style={s.counterN}>{n}</Text>
      <Text style={s.counterL}>{label}</Text>
    </View>
  );
}

function SegButton({
  icon,
  label,
  active,
  onPress,
}: SegButtonProps): JSX.Element {
  return (
    <Pressable onPress={onPress} style={s.segBtn}>
      <Ionicons name={icon} size={20} color={active ? "#fff" : "#9ca3af"} />
      <Text style={[s.segLabel, active && { color: "#fff" }]}>{label}</Text>
      {active && <View style={s.segIndicator} />}
    </Pressable>
  );
}

/* Styles Sheet */
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0b0b0b" },

  header: {
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 8,
    borderBottomColor: "#111",
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  username: { color: "#fff", fontSize: 22, fontWeight: "700" },
  rowEnd: { flexDirection: "row", alignItems: "center" },

  summary: {
    flexDirection: "row",
    paddingHorizontal: 16,
    alignItems: "center",
    marginTop: 8,
  },
  storyPlaceholder: { width: 72, height: 72, borderRadius: 36, backgroundColor: "#444" },
  counters: { flex: 1, flexDirection: "row", justifyContent: "space-around" },
  counterN: { color: "#fff", fontSize: 18, fontWeight: "800" },
  counterL: { color: "#9ca3af", marginTop: 2 },

  actionsRow: { flexDirection: "row", gap: 8, paddingHorizontal: 16, marginTop: 12 },
  action: {
    flex: 1,
    backgroundColor: "#232323",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  square: { flex: 0, width: 44 },
  actionText: { color: "#fff", fontWeight: "700" },

  segment: {
    marginTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#1f1f1f",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: 56,
  },
  segBtn: { alignItems: "center", justifyContent: "center", paddingHorizontal: 8 },
  segLabel: { color: "#9ca3af", fontWeight: "700", marginTop: 4, fontSize: 12 },
  segIndicator: { height: 2, backgroundColor: "#fff", width: 28, marginTop: 8, borderRadius: 2 },

  cell: {
    flex: 1,
    aspectRatio: 1,
    margin: 2,
    borderRadius: 8,
  },
});
