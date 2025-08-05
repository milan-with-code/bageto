import MainLayout from '@/components/MainLayout';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/typography';
import { Entypo, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { SectionList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface GeneralData {
    id: number;
    title: string;
    icon: string;
    route: string;
}
const generalData: { general: GeneralData[]; support: GeneralData[] } = {
    general: [
        { id: 1, title: "Edit Profile", icon: "user", route: "/profile" },
        { id: 2, title: "Change Password", icon: "lock", route: "/profile/change-password" },
        { id: 3, title: "Notification", icon: "bell", route: "/profile/notification" },
        { id: 4, title: "Language", icon: "globe", route: "/profile/language" },
    ],
    support: [
        { id: 5, title: "Help & Support", icon: "help-circle", route: "/profile/help-support" },
        { id: 6, title: "About Us", icon: "info", route: "/profile/about-us" },
    ],
};

const sections = [
    {
        title: 'General',
        data: generalData.general,
    },
    {
        title: 'Support',
        data: generalData.support,
    },
];

const Profile = () => {
    const router = useRouter();
    return (
        <MainLayout>
            <View style={{ marginTop: 22 }}>
                <SectionList
                    sections={sections}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <TouchableOpacity activeOpacity={0.7} style={styles.itemContainer} onPress={() => router.push(item.route)}>
                            <View style={styles.itemContent}>
                                <View style={styles.iconContainer}>
                                    <Feather name={item.icon} size={20} color="#333" />
                                </View>
                                <Text style={styles.itemText}>{item.title}</Text>
                            </View>
                            <Entypo name="chevron-small-right" size={24} color={Colors.charade90} />
                        </TouchableOpacity>
                    )
                    }
                    renderSectionHeader={({ section }) => (
                        <Text style={styles.sectionHeader}>{section.title}</Text>
                    )}
                />
            </View>
            <TouchableOpacity
                style={styles.logoutButton}
                onPress={() => router.push("")}
            >
                <Text style={styles.logoutText} >Logout</Text>
            </TouchableOpacity>
        </MainLayout >
    );
};

const styles = StyleSheet.create({
    itemContainer: {
        paddingTop: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    itemContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderColor: Colors.charade20,
        borderWidth: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    itemText: {
        ...Typography.medium,
        color: Colors.charade90,
    },
    sectionHeader: {
        ...Typography.medium,
        color: Colors.charade90,
        paddingTop: 22,
    },
    logoutButton: {
        paddingVertical: 15,
        borderWidth: 1,
        borderColor: Colors.error,
        borderRadius: 99,
        marginTop: 24,
        alignItems: 'center',
    },
    logoutText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 16,
        lineHeight: 22,
        letterSpacing: -0.02,
        color: Colors.error,
    },
});

export default Profile;
