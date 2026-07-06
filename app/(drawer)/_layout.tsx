import { Ionicons } from '@expo/vector-icons';
import {
  DrawerContentScrollView,
  DrawerItem,
  type DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';
import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/contexts/theme-context';

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const { state, descriptors, navigation } = props;
  const { colors, isDarkMode } = useAppTheme();

  return (
    <DrawerContentScrollView
      {...props}
      style={{ backgroundColor: colors.surface }}
      contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Drawer Menus</Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>CLINICAL PORTAL</Text>
      </View>

      <View style={styles.itemsContainer}>
        {state.routes
          .filter((route) => route.name !== 'logout' && route.name !== 'account-details')
          .map((route) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === state.routes.findIndex((r) => r.key === route.key);
            const label = options.drawerLabel?.toString() ?? options.title ?? route.name;

            return (
              <DrawerItem
                key={route.key}
                label={label}
                icon={options.drawerIcon}
                focused={isFocused}
                activeBackgroundColor={isDarkMode ? '#173447' : '#DDF0F7'}
                activeTintColor="#1878C9"
                inactiveTintColor={colors.headerText}
                onPress={() => navigation.navigate(route.name)}
              />
            );
          })}
      </View>

      <View style={styles.spacer} />

      <View style={[styles.logoutContainer, { borderTopColor: colors.border }]}>
        <DrawerItem
          label="Logout"
          icon={({ size }) => <Ionicons name="log-out-outline" size={size} color="#D32F2F" />}
          labelStyle={styles.logoutLabel}
          onPress={() => navigation.navigate('logout')}
        />
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{ headerShown: false }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}>
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: 'Main Dashboard',
          drawerIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          drawerLabel: 'Profile',
          drawerIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="account-details"
        options={{
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="logout"
        options={{
          drawerItemStyle: { display: 'none' },
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#12305C',
  },
  headerSubtitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#8A96A3',
    letterSpacing: 1,
    marginTop: 2,
  },
  itemsContainer: {
    paddingHorizontal: 4,
  },
  spacer: {
    flex: 1,
    minHeight: 40,
  },
  logoutContainer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E1E5EA',
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  logoutLabel: {
    color: '#D32F2F',
    fontWeight: '600',
  },
});
