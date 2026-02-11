import { StyleSheet, Text, View } from 'react-native';

const developers = [
    {
        name: 'Christian Bajao',
        email: 'christian.bajao@cvsu.edu.ph',
    },
    {
        name: 'Eugene Escario',
        email: 'eugene.escario@cvsu.edu.ph',
    },
    {
        name: 'James Lennard Sabellano',
        email: 'james.sabellano@cvsu.edu.ph',
    },
];

const AboutIndex = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>About Us</Text>

            <View style={styles.section}>
                <Text style={styles.label}>Developed by:</Text>
                {developers.map((dev, index) => (
                    <View key={index} style={styles.devBlock}>
                        <Text style={styles.name}>{dev.name}</Text>
                        <Text style={styles.email}>{dev.email}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>App Version</Text>
                <Text style={styles.info}>1.0.0</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Copyright</Text>
                <Text style={styles.info}>
                    © 2025 Cavite State University. All rights reserved.
                </Text>
            </View>
        </View>
    );
};

export default AboutIndex;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f2f2',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    title: {
        fontSize: 30,
        fontFamily: 'Norwester',

        marginBottom: 24,
        color: '#333',
    },
    section: {
        marginBottom: 20,
        alignItems: 'center',
    },
    label: {
        fontSize: 18,
        color: '#888',
        marginBottom: 10,
        fontFamily: 'Roboto-Regular',
    },
    devBlock: {
        marginBottom: 16,
        alignItems: 'center',
    },
    name: {
        fontSize: 18,
        color: '#000',
        fontFamily: 'Norwester',
    },
    email: {
        fontSize: 14,
        color: '#333',
        marginTop: 4,
        fontFamily: 'Norwester',
    },
    info: {
        fontSize: 16,
        color: '#000',
        textAlign: 'center',
        fontFamily: 'Norwester',
    },
});
