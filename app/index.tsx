import { router } from 'expo-router';
import Entypo from '@expo/vector-icons/Entypo';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {

	function entrar() {

		router.push({
			pathname: '/(tabs)/home',
			params: {
				user: 'John Doe',
			},
		})
	}
	return (
		<View style={styles.container}>
			<View style={styles.parteCima}>
				<View style={styles.logo}>
					<Entypo name="camera" size={24} color="black" />
				</View>
			</View>

			<View style={styles.login}>
				<View style={styles.titulo}>
				<Text>Login</Text>
				</View>

				<View>
					<text>Email</text>
				</View>

				<View>
					<text>Senha</text>
				</View>

				<TouchableOpacity onPress={entrar}>
					<Text>Entrar</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1, 
		backgroundColor: 'black',
	},

	parteCima: {
		flex: 1,
		alignItems: 'center',
	},

	logo: {
		backgroundColor: "white",
		padding: 10
	},

	login: {
		backgroundColor: 'white',
		alignItems: 'center',
		justifyContent: 'space-evenly',
	},

	titulo: {
		
	}
});
