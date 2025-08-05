import React from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    View,
    ViewStyle
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface MainLayoutProps {
    children: React.ReactNode;
    style?: ViewStyle;
    scrollable?: boolean;
    keyboardAvoiding?: boolean;
    backgroundColor?: string;
}

const MainLayout = ({
    children,
    style,
    scrollable = false,
    keyboardAvoiding = false,
    backgroundColor = '#fff',
}: MainLayoutProps) => {

    const content = scrollable ? (
        <ScrollView
            contentContainerStyle={[styles.container, style]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
            {children}
        </ScrollView>
    ) : (
        <View style={[styles.container, style]}>
            {children}
        </View>
    );

    const wrapped = keyboardAvoiding ? (
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={64}
        >
            {content}
        </KeyboardAvoidingView>
    ) : (
        content
    );

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
            {wrapped}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    flex: {
        flex: 1,
    },
});

export default MainLayout;
