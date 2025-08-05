import MainLayout from '@/components/MainLayout';
import TextInputWithIcon from '@/components/ui/TextInput';
import { Colors } from '@/constants/Colors';
import { Feather, Ionicons } from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const EditProfile = () => {
    return (
        <MainLayout scrollable keyboardAvoiding >
            <View style={{ marginVertical: 30 }}>
                <View style={styles.avatarContainer}>
                    <Image source={require('../../assets/images/Avatar.png')} style={styles.avatar} />
                    <TouchableOpacity activeOpacity={0.7} style={styles.pencilWrapper}>
                        <FontAwesome6 name="pencil" size={24} color="white" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.uploadTitle}>Upload Profile Photo</Text>
                <Text style={styles.uploadSubtitle}>
                    Upload Profile Photo PNG{'\n'}Max 10mb.
                </Text>
            </View>

            <View>
                <TextInputWithIcon
                    placeholder="Enter your name"
                    autoCapitalize="words"
                    label="Full Name"
                    IconSymbol={Feather}
                    IconName="user"
                />
                <TextInputWithIcon
                    placeholder="Enter your email"
                    autoCapitalize="none"
                    label="Email"
                    IconSymbol={Ionicons}
                    IconName="mail-outline"
                    containerStyle={styles.inputSpacing}
                />
                <TextInputWithIcon
                    placeholder="+91 82003 49568"
                    autoCapitalize="none"
                    label="Phone Number"
                    IconSymbol={Ionicons}
                    IconName="call-outline"
                    keyboardType="phone-pad"
                />
            </View>
        </MainLayout>
    );
};

const styles = StyleSheet.create({
    avatar: {
        width: '100%',
        height: '100%',
        borderRadius: 40,
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginBottom: 12,
        alignSelf: 'center',
        position: 'relative',
        overflow: 'hidden',
    },
    pencilWrapper: {
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        alignItems: 'center',
        transform: [{ translateY: -12 }],
    },
    uploadTitle: {
        fontFamily: 'Inter_500Medium',
        fontSize: 12,
        lineHeight: 18,
        color: Colors.textPrimary,
        textAlign: 'center',
    },
    uploadSubtitle: {
        fontFamily: 'Inter_400Regular',
        fontSize: 12,
        lineHeight: 18,
        color: Colors.textSecondary,
        paddingTop: 4,
        textAlign: 'center',
    },

    inputSpacing: {
        marginVertical: 18,
    },
});

export default EditProfile;
