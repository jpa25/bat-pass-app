import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    appContainer: {
        flex: 1,
        backgroundColor: '#000000ff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer: {
        flexDirection: 'column',
        borderColor: '#de6b0cff',
        borderWidth: 3,
        justifyContent: 'center',
        alignSelf: 'center',
        marginBottom: 50,
        paddingTop: 20,
        paddingHorizontal: 100,
        backgroundColor: '#353535ff',
    },
    inputContainer: {
        width: '80%',
        flexDirection: 'column',
        alignItems: 'center',
    }
});

export default styles;