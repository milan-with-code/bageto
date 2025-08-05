import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ChatScreen() {
    const { chatId, userName } = useLocalSearchParams<{ chatId: string; userName: string }>();
    const router = useRouter();

    return (
        <View style={{ flex: 1 }}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>

                <View style={styles.userInfo}>
                    <Image
                        source={{ uri: 'https://via.placeholder.com/40x40' }}
                        style={styles.avatar}
                    />
                    <View>
                        <Text style={styles.userName} numberOfLines={1}>{userName ?? 'User'}</Text>
                        <Text style={styles.userStatus}>Active now</Text>
                    </View>
                </View>

                <View style={styles.actions}>
                    <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="call-outline" size={22} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="videocam-outline" size={22} color="#fff" />
                    </TouchableOpacity>
                </View>
            </View>


        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        height: 115,
        backgroundColor: '#2563EB',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    backButton: {
        paddingRight: 12,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 10,
    },
    userName: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    userStatus: {
        color: '#cbd5e1',
        fontSize: 12,
    },
    actions: {
        flexDirection: 'row',
    },
    iconButton: {
        marginLeft: 16,
    },
    body: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
