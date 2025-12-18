import { StatusBar } from 'expo-status-bar';
import App from './src/App';

export default function AppWrapper() {
  return (
    <>
      <App />
      <StatusBar style="auto" />
    </>
  );
}
