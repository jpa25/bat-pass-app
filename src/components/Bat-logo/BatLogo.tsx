import React from 'react';
import { Text, Image } from 'react-native';
import { styles } from './BatLogoStyle';
const batlogo = require('../../../assets/BatLogo.png.png');

export function BatLogo() {
    return (
        <>
            <Text style={styles.title}>BAT PASS GENERATOR</Text>
            <Image source={batlogo}
                style={{
                    resizeMode: 'contain',
                    width: 200,
                    height: 200,
                    alignSelf: 'center'
                }} />
        </>
    );
}