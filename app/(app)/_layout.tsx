import { Stack, Redirect } from 'expo-router';
import { auth } from '../../firebase';

export default function AppLayout() {
  if (!auth.currentUser) {
    return <Redirect href="/(public)/login" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
