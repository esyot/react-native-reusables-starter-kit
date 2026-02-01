import { Link } from 'expo-router';
import { Cog, Home, Lock } from 'lucide-react-native';
import { View } from 'react-native';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <View className="flex-1 bg-background">
      <View className="flex-1 p-4">{children}</View>

      <View className="flex flex-row justify-between border-t border-gray-200 bg-gray-100 p-5">
        <Link href="/auth/login">
          <Lock />
        </Link>
        <Link href="/">
          <Home />
        </Link>

        <Link href="/">
          <Cog />
        </Link>
      </View>
    </View>
  );
}
