/* eslint-disable react-hooks/exhaustive-deps */
import { Colors } from '@/constants/Colors';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    StyleSheet,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';

interface ToggleSwitchProps {
    value?: boolean;
    onValueChange?: (value: boolean) => void;
    width?: number;
    height?: number;
    circleSize?: number;
    activeColor?: string;
    inActiveColor?: string;
    style?: ViewStyle;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
    value = false,
    onValueChange,
    width = 50,
    height = 28,
    circleSize = 20,
    activeColor = Colors.primary,
    inActiveColor = '#dcdde1',
    style,
}) => {
    const [isOn, setIsOn] = useState(value);
    const offsetX = useRef(new Animated.Value(value ? width - circleSize - 4 : 2)).current;

    useEffect(() => {
        const toValue = isOn ? width - circleSize - 4 : 4;
        Animated.timing(offsetX, {
            toValue,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isOn]);

    const toggleSwitch = () => {
        const newValue = !isOn;
        setIsOn(newValue);
        onValueChange && onValueChange(newValue);
    };

    return (
        <TouchableOpacity
            onPress={toggleSwitch}
            activeOpacity={0.8}
            style={[
                {
                    width,
                    height,
                    borderRadius: height / 2,
                    backgroundColor: isOn ? activeColor : inActiveColor,
                },
                styles.track,
                style,
            ]}
        >
            <Animated.View
                style={[
                    styles.thumb,
                    {
                        width: circleSize,
                        height: circleSize,
                        borderRadius: circleSize / 2,
                        transform: [{ translateX: offsetX }],
                    },
                ]}
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    track: {
        justifyContent: 'center',
        padding: 2,
    },
    thumb: {
        backgroundColor: '#fff',
        position: 'absolute',
        top: 4,
        elevation: 2,
    },
});

export default ToggleSwitch;
