import MainLayout from '@/components/MainLayout';
import { Colors } from '@/constants/Colors';
import { AntDesign } from '@expo/vector-icons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CreditCardConvert from '../assets/images/credit-card-convert.svg';
import Profile from '../assets/images/Profile.svg';

interface NotificationDataProps {
    id: string;
    type: 'notification' | 'message';
    title: string;
    icon: (color: string) => React.ReactNode;
}

const notificationsData: NotificationDataProps[] = [
    {
        id: '1',
        type: 'notification',
        title: 'Notifications',
        icon: (color) => <Ionicons name="notifications-outline" size={20} color={color} />,
    },
    {
        id: '2',
        type: 'message',
        title: 'Message',
        icon: (color) => <AntDesign name="message1" size={20} color={color} />,
    },
];

const Notifications = () => {
    const [activeView, setActiveView] = React.useState<'notification' | 'message'>('notification');
    const router = useRouter();


    const goToChat = (chatId: string, userName: string) => {
        router.push({
            pathname: "/chat/[chatId]",
            params: { chatId, userName },
        });
    };

    const renderTabContent = () => {
        if (activeView === 'notification') {
            return (
                <>
                    <Text style={styles.sectionTitle}>Today</Text>
                    <View style={styles.notificationBox}>
                        <View style={styles.notificationIcon}>
                            <CreditCardConvert />
                        </View>
                        <View style={styles.notificationTextContainer}>
                            <Text style={styles.notificationTitle} numberOfLines={1}>
                                New Payment Added!
                            </Text>
                            <Text style={styles.notificationSubtitle} numberOfLines={2}>
                                Your payment has been successfully linked with Docdoc.
                            </Text>
                        </View>
                    </View>
                </>
            );
        }

        if (activeView === 'message') {
            return (
                <>
                    <Text style={[styles.sectionTitle, { marginBottom: 24 }]}>Messages</Text>
                    <TouchableOpacity activeOpacity={0.7} onPress={() => goToChat("03", "milan")} style={styles.messageRow}>
                        <View style={styles.profileWrapper}>
                            <Profile />
                        </View>

                        <View style={styles.messageContent}>
                            <View style={styles.messageTextWrapper}>
                                <Text style={styles.messageSender} numberOfLines={1}>
                                    Guy Hawkins
                                </Text>
                                <Text style={styles.messageSnippet} numberOfLines={1}>
                                    Thanks for contacting me!
                                </Text>
                            </View>
                            <View style={styles.messageMeta}>
                                <Text style={styles.messageTime}>15:23</Text>
                                <View style={styles.messageBadge}>
                                    <Text style={styles.messageBadgeText}>2</Text>
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity >
                </>
            );
        }

        return null;
    };

    return (
        <MainLayout style={styles.container}>
            <View style={styles.tabContainer}>
                {notificationsData.map((item) => {
                    const isActive = activeView === item.type;
                    const color = isActive ? '#fff' : Colors.charade100;

                    return (
                        <TouchableOpacity
                            key={item.id}
                            onPress={() => setActiveView(item.type)}
                            style={[styles.tab, isActive && styles.activeTab]}
                            activeOpacity={0.7}
                        >
                            <Text style={[styles.tabText, { color }]}>{item.title}</Text>
                            <View style={styles.icon}>{item.icon(color)}</View>
                        </TouchableOpacity>
                    );
                })}
            </View>

            {renderTabContent()}
        </MainLayout>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 14,
        paddingHorizontal: 0,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#2563EB08',
        marginHorizontal: 20,
        padding: 4,
        borderRadius: 8,
        borderColor: '#EFF6FF',
        borderWidth: 1,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 4,
    },
    activeTab: {
        backgroundColor: Colors.primary,
    },
    tabText: {
        fontFamily: 'Inter_500Medium',
        fontSize: 12,
        lineHeight: 14,
        letterSpacing: -0.02,
        marginRight: 6,
    },
    icon: {
        justifyContent: 'center',
    },
    sectionTitle: {
        color: Colors.charade80,
        fontFamily: 'Inter_500Medium',
        fontSize: 14,
        lineHeight: 20,
        marginTop: 20,
        marginBottom: 8,
        paddingLeft: 20,
    },
    notificationBox: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        flexDirection: 'row',
        backgroundColor: '#F5FAFF',
        alignItems: 'flex-start',
    },
    notificationIcon: {
        backgroundColor: '#2964E224',
        borderRadius: 16,
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    notificationTextContainer: {
        flex: 1,
    },
    notificationTitle: {
        color: Colors.charade100,
        fontFamily: 'Inter_600SemiBold',
        fontSize: 14,
        lineHeight: 21,
    },
    notificationSubtitle: {
        color: Colors.charade,
        fontFamily: 'Inter_400Regular',
        fontSize: 12,
        lineHeight: 19,
        paddingTop: 2,
    },
    messageRow: {
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
    },
    profileWrapper: {
        width: 52,
        height: 52,
        marginRight: 16,
    },
    messageContent: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    messageTextWrapper: {
        flex: 1,
        paddingRight: 10,
    },
    messageSender: {
        color: Colors.charade100,
        fontFamily: 'Inter_500Medium',
        fontSize: 14,
        lineHeight: 21,
        letterSpacing: 0.2,
    },
    messageSnippet: {
        color: Colors.charade,
        fontFamily: 'Inter_400Regular',
        fontSize: 12,
        lineHeight: 12,
        paddingTop: 4,
        letterSpacing: 0.24,
    },
    messageMeta: {
        alignItems: 'flex-end',
    },
    messageTime: {
        color: '#999999',
        fontFamily: 'Inter_400Regular',
        fontSize: 12,
        lineHeight: 21,
        letterSpacing: 0.24,
    },
    messageBadge: {
        marginTop: 4,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor: Colors.primary,
    },
    messageBadgeText: {
        color: 'white',
        fontFamily: 'Inter_600SemiBold',
        fontSize: 12,
        lineHeight: 10,
        letterSpacing: 0.24,
    },
});

export default Notifications;
