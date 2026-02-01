import React from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { LogIn, Mail, Lock } from 'lucide-react-native';
import Layout from '../layouts/layout';
import { Stack } from 'expo-router';

export default function LoginScreen() {
  const SCREEN_OPTIONS = {
    title: 'Login',
    headerTransparent: true,
  };
  return (
    <Layout>
      <Stack.Screen options={SCREEN_OPTIONS} />
      <View className="flex-1 justify-center px-6 py-12">
        <View className="mb-10 items-center">
          <View className="mb-4 rounded-full bg-blue-600 p-4">
            <LogIn size={32} color="white" />
          </View>
          <Text className="text-3xl font-bold text-foreground">Welcome Back</Text>
          <Text className="mt-2 text-muted-foreground">Please sign in to continue</Text>
        </View>

        <View className="gap-y-4">
          <View>
            <Text className="mb-2 ml-1 text-sm font-medium">Email Address</Text>
            <View className="flex-row items-center rounded-xl border border-border bg-secondary/50 px-4 py-3">
              <Mail size={20} color="#64748b" />
              <TextInput
                placeholder="email@example.com"
                className="ml-3 flex-1 text-foreground"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View>
            <Text className="mb-2 ml-1 text-sm font-medium">Password</Text>
            <View className="flex-row items-center rounded-xl border border-border bg-secondary/50 px-4 py-3">
              <Lock size={20} color="#64748b" />
              <TextInput
                placeholder="••••••••"
                className="ml-3 flex-1 text-foreground"
                secureTextEntry
              />
            </View>
          </View>

          <Pressable className="items-end">
            <Text className="text-sm font-medium text-blue-600">Forgot Password?</Text>
          </Pressable>

          <Pressable
            className="mt-4 h-14 items-center justify-center rounded-xl bg-primary active:opacity-90"
            onPress={() => console.log('Login Pressed')}>
            <Text className="text-lg font-bold text-primary-foreground">Login</Text>
          </Pressable>
        </View>

        <View className="mt-8 flex-row justify-center">
          <Text className="text-muted-foreground">Don't have an account? </Text>
          <Pressable>
            <Text className="font-bold text-blue-600">Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </Layout>
  );
}
