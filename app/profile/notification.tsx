import MainLayout from '@/components/MainLayout';
import ToggleSwitch from '@/components/ui/ToggleSwitch';
import { Colors } from '@/constants/Colors';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';


interface NotificationProps {
    id: number;
    title: string;
}

const notificationData: NotificationProps[] = [
    {
        id: 1,
        title: 'Allow Notifications',
    },
    {
        id: 2,
        title: 'Email Notifications',
    },
    {
        id: 3,
        title: 'Order Notifications',
    },
    {
        id: 4,
        title: 'General Notifications',
    }
]

const Notification = () => {
    const [isEnabled, setIsEnabled] = useState<boolean>(false);

    const renderItem = ({ item }: { item: NotificationProps }) => (
        <View style={styles.row}>
            <Text style={styles.title}>{item.title}</Text>
            <ToggleSwitch
                value={isEnabled}
                onValueChange={setIsEnabled}
            />
        </View>
    );

    return (
        <MainLayout style={{ flex: 1, marginTop: 22 }}>
            <FlatList
                data={notificationData}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
            />
        </MainLayout>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.charade20,
    },
    title: {
        fontSize: 16,
        fontFamily: 'Inter_500Medium',
        color: Colors.charade90,
        lineHeight: 20,

    },
});

export default Notification
