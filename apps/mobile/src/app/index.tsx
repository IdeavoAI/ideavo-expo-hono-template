import { Image, View } from 'react-native';
import { useUniwind } from 'uniwind';
import { Text } from '@/components/ui/text';

const WORDMARK = {
  light: require('@/assets/images/wordmark-light.png'),
  dark: require('@/assets/images/wordmark-dark.png'),
};

export default function HomeScreen() {
  const { theme } = useUniwind();

  return (
    <View className="flex-1 items-center justify-center gap-8 bg-background px-8">
      <Image
        source={theme === 'dark' ? WORDMARK.dark : WORDMARK.light}
        className="h-12 w-52"
        resizeMode="contain"
        accessibilityLabel="Ideavo"
      />
      <Text variant="h1" className="text-3xl font-bold">
        Your app starts here
      </Text>
    </View>
  );
}
