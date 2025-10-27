import React, { useState } from "react";
import { View, KeyboardAvoidingView, Platform, Alert } from "react-native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useForm } from "react-hook-form";
import supabase from "../../services/supabase";
import { IEmailLayout } from "../../types";
import { AppHeader } from "./AppHeader";
import { LoginForm } from "./LoginForm";
import { ResponsiveContainer } from "../../components";
import { useCreateUserMutation } from "../../redux/api/userApi";

type RootStackParamList = {
  Login: undefined;
  SetupProfile: undefined;
  Main: undefined;
};

type LoginScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Login">;
};

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [loading, setLoading] = useState(false);
  const [createUser] = useCreateUserMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IEmailLayout>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleEmailSignIn = async (data: IEmailLayout) => {
    setLoading(true);
    try {
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        Alert.alert("Login Error", error.message);
      } else if (authData.user && authData.session) {
        // Wait a bit for AsyncStorage to persist the session
        await new Promise((resolve) => setTimeout(resolve, 100));

        // Ensure user exists in the backend database
        try {
          await createUser({
            email: authData.user.email!,
            userId: authData.user.id,
          }).unwrap();
        } catch (err: any) {
          // User might already exist, which is fine
          console.log(
            "Create user result:",
            err?.data?.message || "User creation attempted"
          );
        }

        // Check if user has completed profile
        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("first_name")
          .eq("user_id", authData.user.id)
          .single();

        if (userError) {
          console.error("Error fetching user:", userError);
          navigation.replace("Main");
        } else if (!userData?.first_name) {
          // User needs to complete profile
          navigation.replace("SetupProfile");
        } else {
          // User has completed profile
          navigation.replace("Main");
        }
      }
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignUp = async (data: IEmailLayout) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });

      if (error) {
        Alert.alert("Sign Up Error", error.message);
      } else {
        Alert.alert("Success", "Check your email to confirm your account!");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAuth = handleSubmit(
    isLogin ? handleEmailSignIn : handleEmailSignUp
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: "#fff" }}
    >
      <ResponsiveContainer disableTopPadding>
        <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
          <AppHeader
            title="BeerMeter"
            subtitle="Track your pub expenses with friends"
          />

          <LoginForm
            control={control}
            errors={errors}
            isLogin={isLogin}
            loading={loading}
            onSubmit={handleAuth}
            onToggleMode={() => setIsLogin(!isLogin)}
          />
        </View>
      </ResponsiveContainer>
    </KeyboardAvoidingView>
  );
}
