import { useSignUp } from "@clerk/expo";
import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { errorMessage } from "@/utils/clerk-errors";

type Step = "form" | "verify";

export default function SignUpScreen() {
  const { signUp, fetchStatus } = useSignUp();

  const [step, setStep] = useState<Step>("form");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const fetching = fetchStatus === "fetching";

  const handleSignUp = async () => {
    setFormError(null);
    const { error } = await signUp.password({ emailAddress, password });

    if (error) {
      setFormError(errorMessage(error) ?? "Couldn't create your account.");
      return;
    }

    if (signUp.status === "complete") {
      await signUp.finalize();
      return;
    }

    if (signUp.unverifiedFields.includes("email_address")) {
      await signUp.verifications.sendEmailCode();
      setStep("verify");
      return;
    }

    setFormError("This account needs additional information to sign up.");
  };

  const handleVerify = async () => {
    setFormError(null);
    const { error } = await signUp.verifications.verifyEmailCode({ code });

    if (error) {
      setFormError(errorMessage(error) ?? "That code didn't work.");
      return;
    }

    if (signUp.status === "complete") {
      await signUp.finalize();
    }
  };

  if (step === "verify") {
    return (
      <View className="flex-1 items-center justify-center bg-neutral-100 p-6">
        <View className="w-full max-w-sm gap-3">
          <Text className="text-xl font-semibold">Check your email</Text>
          <Text className="text-sm text-neutral-600">
            Enter the code we sent to {emailAddress}
          </Text>

          <TextInput
            className="rounded-lg border border-neutral-300 px-3 py-2.5 text-base"
            placeholder="Verification code"
            keyboardType="number-pad"
            value={code}
            onChangeText={setCode}
          />

          {formError ? (
            <Text className="text-sm text-red-600">{formError}</Text>
          ) : null}

          <Pressable
            className="items-center rounded-lg bg-sky-600 py-3"
            disabled={fetching}
            onPress={handleVerify}
          >
            <Text className="font-semibold text-white">Verify</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 items-center justify-center bg-neutral-100 p-6">
      <View className="w-full max-w-sm gap-3">
        <Text className="text-xl font-semibold">Create an account</Text>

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
          onPress={handleSignUp}
        >
          <Text className="font-semibold text-white">Sign up</Text>
        </Pressable>

        <View nativeID="clerk-captcha" />

        <Link href="/sign-in" className="mt-2 text-center text-sky-600">
          Already have an account? Sign in
        </Link>
      </View>
    </View>
  );
}
