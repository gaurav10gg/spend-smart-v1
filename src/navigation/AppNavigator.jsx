import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer }      from '@react-navigation/native';
import { View, Text, StyleSheet }   from 'react-native';
import { colors, fs }               from '../utils/theme';

import HomeScreen    from '../screens/HomeScreen';
import ScanScreen    from '../screens/ScanScreen';
import HistoryScreen from '../screens/HistoryScreen';
import BudgetScreen  from '../screens/BudgetScreen';

const Tab = createBottomTabNavigator();

const TABS = [
  {
    name:   'Home',
    label:  'Home',
    screen: HomeScreen,
    icon:   (focused) => (
      <View style={[styles.iconBox, focused && styles.iconBoxActive]}>
        <Text style={[styles.iconEmoji]}>⊞</Text>
      </View>
    ),
  },
  {
    name:   'Scan',
    label:  'Scan',
    screen: ScanScreen,
    icon:   (focused) => (
      <View style={[styles.scanBtn, focused && styles.scanBtnActive]}>
        <Text style={styles.scanIcon}>⊕</Text>
      </View>
    ),
  },
  {
    name:   'History',
    label:  'History',
    screen: HistoryScreen,
    icon:   (focused) => (
      <View style={[styles.iconBox, focused && styles.iconBoxActive]}>
        <Text style={[styles.iconEmoji]}>≡</Text>
      </View>
    ),
  },
  {
    name:   'Budget',
    label:  'Budget',
    screen: BudgetScreen,
    icon:   (focused) => (
      <View style={[styles.iconBox, focused && styles.iconBoxActive]}>
        <Text style={[styles.iconEmoji]}>◎</Text>
      </View>
    ),
  },
];

function TabIcon({ tab, focused }) {
  return (
    <View style={styles.tabItem}>
      {tab.icon(focused)}
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
        {tab.label}
      </Text>
      {focused && tab.name !== 'Scan' && <View style={styles.indicator} />}
    </View>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown:     false,
          tabBarStyle:     styles.tabBar,
          tabBarShowLabel: false,
        }}
      >
        {TABS.map(tab => (
          <Tab.Screen
            key={tab.name}
            name={tab.name}
            component={tab.screen}
            options={{
              tabBarIcon: ({ focused }) => (
                <TabIcon tab={tab} focused={focused} />
              ),
            }}
          />
        ))}
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0a0a0a',
    borderTopColor:  'rgba(255,255,255,0.07)',
    borderTopWidth:   1,
    height:           82,
    paddingTop:        6,
    paddingBottom:    16,
    paddingHorizontal: 8,
  },
  tabItem: {
    alignItems:    'center',
    justifyContent:'center',
    gap:            5,
    paddingTop:     4,
    minWidth:       64,
  },

  // Regular icon box
  iconBox: {
    width:           44,
    height:          44,
    borderRadius:    14,
    alignItems:      'center',
    justifyContent:  'center',
    backgroundColor: 'transparent',
  },
  iconBoxActive: {
    backgroundColor: 'rgba(0,255,136,0.10)',
    borderWidth:      1,
    borderColor:     'rgba(0,255,136,0.20)',
  },
  iconEmoji: {
    fontSize: fs(22),
    color:   '#f0f0f0',
  },

  // Scan button — special elevated style
  scanBtn: {
    width:           52,
    height:          52,
    borderRadius:    16,
    alignItems:      'center',
    justifyContent:  'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.12)',
    marginTop:       -10,
  },
  scanBtnActive: {
    backgroundColor: 'rgba(0,255,136,0.12)',
    borderColor:     'rgba(0,255,136,0.35)',
  },
  scanIcon: {
    fontSize: fs(26),
    color:   colors.neonGreen,
  },

  // Labels
  tabLabel: {
    fontSize:   fs(11),
    color:     '#555',
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    color:      colors.neonGreen,
    fontWeight: '600',
  },

  // Active indicator dot
  indicator: {
    width:           16,
    height:           2,
    backgroundColor: colors.neonGreen,
    borderRadius:     99,
    marginTop:         1,
  },
});