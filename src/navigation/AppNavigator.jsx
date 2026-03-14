import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/theme';

import HomeScreen    from '../screens/HomeScreen';
import ScanScreen    from '../screens/ScanScreen';
import HistoryScreen from '../screens/HistoryScreen';
import InsightsScreen from '../screens/InsightsScreen';
import BudgetScreen  from '../screens/BudgetScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ name, focused }) {
  const icons = {
    Home:     focused ? '⬡' : '⬡',
    Scan:     '⊕',
    History:  focused ? '▤' : '▤',
    Insights: focused ? '◈' : '◈',
    Budget:   focused ? '◎' : '◎',
  };
  return (
    <View style={styles.iconWrap}>
      <Text style={[styles.icon, focused && styles.iconActive]}>
        {icons[name]}
      </Text>
      <Text style={[styles.label, focused && styles.labelActive]}>
        {name}
      </Text>
      {focused && <View style={styles.dot} />}
    </View>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarShowLabel: false,
        }}
      >
        <Tab.Screen name="Home"     component={HomeScreen}
          options={{ tabBarIcon: ({ focused }) => <TabIcon name="Home" focused={focused} /> }} />
        <Tab.Screen name="Scan"     component={ScanScreen}
          options={{ tabBarIcon: ({ focused }) => <TabIcon name="Scan" focused={focused} /> }} />
        <Tab.Screen name="History"  component={HistoryScreen}
          options={{ tabBarIcon: ({ focused }) => <TabIcon name="History" focused={focused} /> }} />
        <Tab.Screen name="Insights" component={InsightsScreen}
          options={{ tabBarIcon: ({ focused }) => <TabIcon name="Insights" focused={focused} /> }} />
        <Tab.Screen name="Budget"   component={BudgetScreen}
          options={{ tabBarIcon: ({ focused }) => <TabIcon name="Budget" focused={focused} /> }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0a0a0a',
    borderTopColor:  'rgba(255,255,255,0.06)',
    borderTopWidth:  1,
    height:          64,
    paddingBottom:   8,
  },
  iconWrap: {
    alignItems:  'center',
    gap:          4,
    paddingTop:   8,
  },
  icon: {
    fontSize:  18,
    color:    '#444',
  },
  iconActive: {
    color: colors.neonGreen,
  },
  label: {
    fontSize: 9,
    color:   '#444',
  },
  labelActive: {
    color: colors.neonGreen,
  },
  dot: {
    width:           3,
    height:          3,
    borderRadius:    99,
    backgroundColor: colors.neonGreen,
    marginTop:       2,
  },
});