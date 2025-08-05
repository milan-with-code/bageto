import MainLayout from '@/components/MainLayout';
import CustomButton from '@/components/ui/Button';
import TextInputWithIcon from '@/components/ui/TextInput';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const ChangePassword = () => {
    return (
        <MainLayout style={styles.container}>
            <TextInputWithIcon
                placeholder="Enter your name"
                autoCapitalize="words"
                label="Old Password"
                IconSymbol={MaterialIcons}
                IconName="lock-outline"
                secureTextToggle={true}
            />
            <TextInputWithIcon
                placeholder="Enter your password"
                autoCapitalize="words"
                label="New Password"
                IconSymbol={MaterialIcons}
                IconName="lock-outline"
                containerStyle={styles.inputSpacing}
                secureTextToggle={true}
            />
            <TextInputWithIcon
                placeholder="Enter your password"
                autoCapitalize="words"
                label="Confirm New Password"
                IconSymbol={MaterialIcons}
                IconName="lock-outline"
                secureTextToggle={true}
            />
            <View style={styles.buttonWrapper}>
                <CustomButton title="Save Password" />
            </View>
        </MainLayout>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 22,
    },
    inputSpacing: {
        marginVertical: 18,
    },
    buttonWrapper: {
        position: 'absolute',
        bottom: 50,
        width: '100%',
        left: 20,
        right: 20,
    },
});

export default ChangePassword;
