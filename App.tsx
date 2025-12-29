import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppLightTheme, AppDarkTheme } from './src/theme';
import { TaskProvider } from './src/context/TaskContext';

// Screens
import { HomeScreen } from './src/screens/HomeScreen';
import { CreateTaskScreen } from './src/screens/CreateTaskScreen';
import { ViewTaskScreen } from './src/screens/ViewTaskScreen';
import { UpdateTaskScreen } from './src/screens/UpdateTaskScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? AppDarkTheme : AppLightTheme;

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <TaskProvider>
          <NavigationContainer theme={theme}>
            <StatusBar
              barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
              backgroundColor={theme.colors.background}
            />
            <Stack.Navigator
              initialRouteName="Home"
              screenOptions={{
                headerStyle: {
                  backgroundColor: theme.colors.elevation.level2,
                },
                headerTintColor: theme.colors.onSurface,
                headerTitleStyle: {
                  fontWeight: 'bold',
                },
              }}
            >
              <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ title: 'My Tasks' }}
              />
              <Stack.Screen
                name="CreateTask"
                component={CreateTaskScreen}
                options={{ title: 'New Task' }}
              />
              <Stack.Screen
                name="ViewTask"
                component={ViewTaskScreen}
                options={{ title: 'Task Details' }}
              />
              <Stack.Screen
                name="UpdateTask"
                component={UpdateTaskScreen}
                options={{ title: 'Edit Task' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </TaskProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
