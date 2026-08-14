import { useSignIn } from "@clerk/expo";
import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { errorMessage } from "@/utils/clerk-errors";

export default function SignInScreen() {
  const { signIn, fetchStatus } = useSignIn();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const fetching = fetchStatus === "fetching";

  const handleSignIn = async () => {
    setFormError(null);
    const { error } = await signIn.password({ emailAddress, password });

    if (error) {
      setFormError(errorMessage(error) ?? "Couldn't sign in.");
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize();
    } else if (signIn.status === "needs_second_factor") {
      setFormError("This account requires additional verification.");
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-neutral-100 p-6">
      <View className="w-full max-w-sm gap-3">
        <Text className="text-xl font-semibold">Sign in</Text>

        <TextInput
          className="rounded-lg border border-neutral-300 px-3 py-2.5 text-base"
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={emailAddress}
          onChangeText={setEmailAddress}
        />
        <TextInput
          className="rounded-lg border border-neutral-300 px-3 py-2.5 text-base"
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {formError ? (
          <Text className="text-sm text-red-600">{formError}</Text>
        ) : null}

        <Pressable
          className="items-center rounded-lg bg-sky-600 py-3"
          disabled={fetching}
          onPress={handleSignIn}
        >
          <Text className="font-semibold text-white">Sign in</Text>
        </Pressable>

        <Link href="/sign-up" className="mt-2 text-center text-sky-600">
          Don&apos;t have an account? Sign up
        </Link>
      </View>
    </View>
  );
}
