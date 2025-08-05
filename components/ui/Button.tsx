import { Colors } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

interface CustomButtonProps {
    title: string;
    style?: ViewStyle;
    titleStyle?: TextStyle
}

const CustomButton = ({ title, style, titleStyle }: CustomButtonProps) => {
    return (
        <TouchableOpacity activeOpacity={0.7} style={[styles.button, style]}>
            <Text style={[styles.text, titleStyle]}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 17,
        backgroundColor: Colors.charade100,
        borderRadius: 56,
        alignItems: 'center',
    },
    text: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 16,
        lineHeight: 22,
        letterSpacing: -0.02,
        color: 'white',
    },
});

export default CustomButton;
