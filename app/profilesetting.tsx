import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileSetting(): React.JSX.Element {
	const [fullName] = useState<string>('John Doe');

	const rows = [
		{ id: 'my-profile', label: 'My Profile' },
		{ id: 'details', label: 'View Account Details' },
		{ id: 'help', label: 'Help & Support' },
	];

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.headerRow}>
				<TouchableOpacity onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
					<Ionicons name="chevron-back" size={22} color="#0C2057" />
				</TouchableOpacity>
				<Text style={styles.headerTitle}>Account Settings</Text>
				<View style={{ width: 22 }} />
			</View>

			<Text style={styles.sectionTitle}>My Profile</Text>

			<View style={styles.avatarWrap}>
				<View>
					<Image source={require('@/assets/images/icon.png')} style={styles.avatar} />
					<TouchableOpacity style={styles.avatarEdit}>
						<Ionicons name="create-outline" size={14} color="#FFFFFF" />
					</TouchableOpacity>
				</View>
				<Text style={styles.profileName}>{fullName}</Text>
			</View>

			<View style={styles.menuList}>
				{rows.map((r) => (
					<View key={r.id} style={styles.menuItemWrap}>
						<TouchableOpacity
							style={styles.menuItem}
						onPress={() => {
							console.log('Button pressed:', r.id);
							if (r.id === 'my-profile') {
								console.log('Navigating to myprofile');
								router.push('/(tabs)/myprofile');
							} else if (r.id === 'details') {
								console.log('Navigating to accountdetails');
								router.push('/(tabs)/accountdetails');
							} else if (r.id === 'help') {
								console.log('Navigating to help');
								router.push('/(tabs)/help');
							}
						}}
						>
							<View style={styles.bullet} />
							<Text style={styles.menuText}>{r.label}</Text>
						</TouchableOpacity>
						<View style={styles.separator} />
					</View>
				))}
			</View>

			<TouchableOpacity style={styles.logoutBtn}>
				<Text style={styles.logoutText}>Logout</Text>
			</TouchableOpacity>
		</SafeAreaView>
	);
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const isSmallScreen = screenWidth < 375;
const isLargeScreen = screenWidth > 414;
const isAndroid = Platform.OS === 'android';

const styles = StyleSheet.create({
	container: { 
		flex: 1, 
		backgroundColor: '#FFFFFF', 
		paddingHorizontal: isSmallScreen ? 12 : isAndroid ? 16 : 20 
	},
	headerRow: { 
		flexDirection: 'row', 
		alignItems: 'center', 
		gap: 8, 
		paddingVertical: isSmallScreen ? 8 : isAndroid ? 12 : 16 
	},
	headerTitle: { 
		flex: 1, 
		textAlign: 'center', 
		fontSize: isSmallScreen ? 18 : isAndroid ? 20 : 22, 
		fontWeight: '700', 
		color: '#0C2057' 
	},
	sectionTitle: { 
		marginTop: isSmallScreen ? 10 : 14, 
		textAlign: 'center', 
		fontSize: isSmallScreen ? 18 : 20, 
		fontWeight: '700', 
		color: '#0C2057' 
	},
	avatarWrap: { 
		alignItems: 'center', 
		marginTop: isSmallScreen ? 20 : isAndroid ? 20 : 30, 
		marginBottom: isSmallScreen ? 12 : 16 
	},
	avatar: { 
		width: isSmallScreen ? 120 : isAndroid ? 140 : 150, 
		height: isSmallScreen ? 120 : isAndroid ? 140 : 150, 
		borderRadius: isSmallScreen ? 60 : isAndroid ? 70 : 75, 
		backgroundColor: '#E6EEFF' 
	},
	avatarEdit: { 
		position: 'absolute', 
		bottom: 4, 
		right: 4, 
		backgroundColor: '#3366CC', 
		width: isSmallScreen ? 22 : 24, 
		height: isSmallScreen ? 22 : 24, 
		borderRadius: isSmallScreen ? 11 : 12, 
		alignItems: 'center', 
		justifyContent: 'center', 
		borderWidth: 2, 
		borderColor: '#FFFFFF' 
	},
	profileName: { 
		marginTop: isSmallScreen ? 6 : 8, 
		fontSize: isSmallScreen ? 18 : 20, 
		fontWeight: '700', 
		color: '#0C2057' 
	},
	menuList: { 
		marginTop: isSmallScreen ? 40 : isAndroid ? 60 : 70, 
		paddingHorizontal: isSmallScreen ? 12 : isAndroid ? 16 : 20 
	},
	menuItemWrap: { 
		marginBottom: isSmallScreen ? 8 : 12 
	},
	menuItem: { 
		flexDirection: 'row', 
		alignItems: 'center', 
		paddingVertical: isSmallScreen ? 14 : isAndroid ? 16 : 18 
	},
	bullet: { 
		width: isSmallScreen ? 16 : 18, 
		height: isSmallScreen ? 16 : 18, 
		borderRadius: isSmallScreen ? 8 : 9, 
		backgroundColor: '#F1F5F9', 
		borderWidth: 1, 
		borderColor: '#E2E8F0', 
		marginRight: isSmallScreen ? 10 : 12 
	},
	menuText: { 
		fontSize: isSmallScreen ? 14 : 16, 
		color: '#0C2057', 
		fontWeight: '600' 
	},
	separator: { 
		height: 1, 
		backgroundColor: '#E5E7EB' 
	},
	logoutBtn: { 
		marginTop: isSmallScreen ? 18 : 20, 
		backgroundColor: '#23386F', 
		borderRadius: 8, 
		height: isSmallScreen ? 44 : isAndroid ? 48 : 52, 
		alignItems: 'center', 
		justifyContent: 'center', 
		marginBottom: isSmallScreen ? 16 : 20, 
		marginHorizontal: isSmallScreen ? 12 : isAndroid ? 16 : 20 
	},
	logoutText: { 
		color: '#FFFFFF', 
		fontSize: isSmallScreen ? 15 : 16, 
		fontWeight: '600' 
	},
});
