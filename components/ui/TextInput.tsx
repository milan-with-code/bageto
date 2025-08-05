import { Colors } from '@/constants/Colors';
import { Entypo, Feather, FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { TextInputProps as RNTextInputProps, StyleSheet, Text, TextInput, TextStyle, View, ViewStyle } from 'react-native';

type IconType =
    | typeof Ionicons
    | typeof MaterialIcons
    | typeof Entypo
    | typeof FontAwesome
    | typeof Feather;

interface TextInputProps extends RNTextInputProps {
    label?: string;
    style?: TextStyle;
    containerStyle?: ViewStyle;
    IconSymbol: IconType;
    IconName: string;
    IconColor?: string;
    secureTextToggle?: boolean;
}

const TextInputWithIcon: React.FC<TextInputProps> = ({ IconSymbol, IconName, IconColor = "#A0A0A0", containerStyle, label, style, secureTextToggle = false, ...rest }) => {

    const [showPassword, setShowPassword] = useState<boolean>(false);

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };

    return (
        <View style={[containerStyle]}>
            {
                label &&
                <Text style={{ fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 22, color: Colors.invert, marginBottom: 10 }}>{label}</Text>
            }
            <View style={styles.container}>
                <IconSymbol name={IconName} size={24} color={IconColor} />
                <TextInput
                    style={[styles.input, style]}
                    placeholderTextColor={Colors.charade40}
                    secureTextEntry={!showPassword}
                    {...rest}
                />
                {secureTextToggle && (
                    <Feather
                        name={showPassword ? 'eye-off' : 'eye'}
                        size={22}
                        color={Colors.charade}
                        onPress={toggleShowPassword}
                    />
                )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.charade4002,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 24,
    },
    input: {
        flex: 1,
        marginLeft: 12,
        fontSize: 16,
        fontFamily: 'Inter_400Regular',
        color: Colors.charade100,
    },
});

export default TextInputWithIcon;
