import { useAuth, useUser } from "@clerk/expo";
import { Pressable, Text, View } from "react-native";

export default function HomeScreen() {
  const { signOut } = useAuth();
  const { user } = useUser();

  return (
    <View className="flex-1 items-center justify-center bg-neutral-100 p-6">
      <View className="w-full max-w-sm gap-3">
        <Text className="text-xl font-semibold">
          Welcome{user?.firstName ? `, ${user.firstName}` : ""}
        </Text>
        <Text className="text-sm text-neutral-600">
          {user?.primaryEmailAddress?.emailAddress}
        </Text>

        <Pressable
          className="items-center rounded-lg bg-sky-600 py-3"
          onPress={() => signOut()}
        >
          <Text className="font-semibold text-white">Sign out</Text>
        </Pressable>
      </View>
    </View>
  );
}
