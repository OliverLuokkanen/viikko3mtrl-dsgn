import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './screens/HomeScreen';
import SecondScreen from './screens/SecondScreen';
import CustomAppBar from './components/CustomAppBar';
import { PaperProvider } from 'react-native-paper';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <PaperProvider>
        <Stack.Navigator initialRouteName="Home"
        screenOptions={{
          header: (props) => <CustomAppBar {...props} />,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen} 
        />
      <Stack.Screen
          name="SecondScreen"
          component={SecondScreen}
        />
      </Stack.Navigator>
    <StatusBar style="auto" />
      </PaperProvider>
    </NavigationContainer>
  );
};
