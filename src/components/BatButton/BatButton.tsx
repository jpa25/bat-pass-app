import React from 'react';
import { Text, Pressable } from 'react-native';
import { styles } from './BatButtonStyle';
import { BatTextInput } from '../batTextInput/batTextInput';
import generatePassword from '../../services/passwordService';
import * as Clipboard from 'expo-clipboard';

export function BatButton() {
    const [pass, setPass] = React.useState('');

    function handleGenerateButton() {
        let generateToken = generatePassword();
        setPass(generateToken);
    }

    function handleCopyButton() {
        Clipboard.setStringAsync(pass);
        alert('Password copied!');
    }
    return (
        <>
            <BatTextInput pass={pass} />

            <Pressable onPress={handleGenerateButton} style={styles.button} >
                <Text style={styles.text}>GENERATE</Text>

            </Pressable>

            <Pressable onPress={handleCopyButton} style={styles.button} >
                <Text style={styles.text}>⚡ COPY</Text>
            </Pressable>
        </>
    );
}