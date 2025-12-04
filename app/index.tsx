import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View className='flex-1 justify-center items-center bg-slate-100'>
      <Text className='text-7xl text-zinc-900 font-bold '>IT BEGINS!</Text>
      <Link href='/onboarding' className='text-2xl text-zinc-900 font-bold '>
        Get Started
      </Link>
    </View>
  );
}
