import { Colors } from '@/constants/Colors';
import { Stack } from 'expo-router';
import React from 'react';

const ProfileLayout = () => {
    return (
        <Stack screenOptions={{
            headerShown: true, headerTitleStyle: {
                fontFamily: 'Inter_500Medium',
                fontSize: 18,
                color: Colors.charade100,
            }
        }}>
            <Stack.Screen name="index" options={{ title: "Edit Profile" }} />
            <Stack.Screen name="change-password" options={{ title: "Change Password" }} />
            <Stack.Screen name="notification" options={{ title: "Notification" }} />
            <Stack.Screen name="language" options={{ title: "Language" }} />
            <Stack.Screen name="help-support" options={{ title: "Help & Support" }} />
            <Stack.Screen name="about-us" options={{ title: "About Us" }} />
        </Stack>
    );
};

export default ProfileLayout;
