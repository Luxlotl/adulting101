import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Dimensions, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AccountDetails(): React.JSX.Element {
	const [accountCreated] = useState<string>('December 12, 2021');
	const [lastLogin] = useState<string>('August 18, 2025');

	const handleDeactivateAccount = () => {
		Alert.alert(
			'Deactivate Account',
			'Are you sure you want to deactivate your account? You can reactivate it anytime by logging in again.',
			[
				{
					text: 'Cancel',
					style: 'cancel',
				},
				{
					text: 'Deactivate',
					style: 'destructive',
					onPress: () => {
						// Handle account deactivation logic here
						console.log('Account deactivated');
					},
				},
			]
		);
	};

	const handleDeleteAccount = () => {
		Alert.alert(
			'Delete Account',
			'Are you sure you want to permanently delete your account? This action cannot be undone and all your data will be lost.',
			[
				{
					text: 'Cancel',
					style: 'cancel',
				},
				{
					text: 'Delete',
					style: 'destructive',
					onPress: () => {
						// Handle account deletion logic here
						console.log('Account deleted');
					},
				},
			]
		);
	};
	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.headerRow}>
				<TouchableOpacity onPress={() => router.push('/(tabs)/profilesetting')}>
					<Ionicons name="chevron-back" size={22} color="#0C2057" />
				</TouchableOpacity>
				<Text style={styles.headerTitle}>Account Details</Text>
				<View style={{ width: 15 }} />
			</View>

			<View style={styles.centeredContent}>
				<View style={styles.contentCard}>
					<View style={styles.infoSection}>
						<View style={styles.infoRow}>
							<Text style={styles.infoLabel}>Account Created</Text>
							<Text style={styles.infoValue}>{accountCreated}</Text>
						</View>
						<View style={styles.infoRow}>
							<Text style={styles.infoLabel}>Last Log in</Text>
							<Text style={styles.infoValue}>{lastLogin}</Text>
						</View>
					</View>

					<View style={styles.separator} />

				<View style={styles.actionsSection}>
					<TouchableOpacity style={styles.deactivateButton} onPress={handleDeactivateAccount}>
						<Text style={styles.deactivateButtonText}>Deactivate Account</Text>
					</TouchableOpacity>

					<TouchableOpacity style={styles.deleteButton} onPress={handleDeleteAccount}>
						<Text style={styles.deleteButtonText}>Delete Account</Text>
					</TouchableOpacity>
				</View>
				</View>
			</View>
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
		backgroundColor: '#F8FAFC',
	},
	headerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		paddingVertical: isSmallScreen ? 12 : isAndroid ? 16 : 20,
		paddingHorizontal: isSmallScreen ? 16 : isAndroid ? 20 : 24,
	},
	centeredContent: {
		flex: 1,
		justifyContent: 'flex-start',
		alignItems: 'center',
		paddingHorizontal: isSmallScreen ? 16 : isAndroid ? 20 : 24,
		paddingTop: isSmallScreen ? 40 : isAndroid ? 50 : 60,
		paddingBottom: isSmallScreen ? 20 : 30,
	},
	headerTitle: {
		flex: 1,
		textAlign: 'center',
		fontSize: isSmallScreen ? 18 : isAndroid ? 20 : 22,
		fontWeight: '700',
		color: '#0C2057',
		marginLeft: 1,
	},
	contentCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 15,
		padding: isSmallScreen ? 20 : isAndroid ? 24 : 28,
		width: isSmallScreen ? screenWidth * 0.95 : screenWidth * 0.9,
		maxWidth: isLargeScreen ? 450 : 400,
		minHeight: isSmallScreen ? 280 : 320,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 4,
	},
	infoSection: {
		marginBottom: isSmallScreen ? 16 : 20,
	},
	infoRow: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingVertical: isSmallScreen ? 10 : isAndroid ? 12 : 14,
	},
	infoLabel: {
		fontSize: isSmallScreen ? 15 : isAndroid ? 16 : 17,
		fontWeight: '500',
		color: '#374151',
		flex: 1,
	},
	infoValue: {
		fontSize: isSmallScreen ? 15 : isAndroid ? 16 : 17,
		fontWeight: '600',
		color: '#111827',
		textAlign: 'right',
		flex: 1,
	},
	separator: {
		height: 1,
		backgroundColor: '#E5E7EB',
		marginVertical: isSmallScreen ? 16 : 20,
	},
	actionsSection: {
		gap: isSmallScreen ? 12 : isAndroid ? 14 : 16,
	},
	deactivateButton: {
		backgroundColor: '#2D4CA4',
		borderRadius: 20,
		height: isSmallScreen ? 44 : isAndroid ? 48 : 52,
		alignItems: 'center',
		justifyContent: 'center',
	},
	deactivateButtonText: {
		color: '#FFFFFF',
		fontSize: isSmallScreen ? 15 : isAndroid ? 16 : 17,
		fontWeight: '600',
	},
	deleteButton: {
		backgroundColor: '#DC2626',
		borderRadius: 20,
		height: isSmallScreen ? 44 : isAndroid ? 48 : 52,
		alignItems: 'center',
		justifyContent: 'center',
	},
	deleteButtonText: {
		color: '#FFFFFF',
		fontSize: isSmallScreen ? 15 : isAndroid ? 16 : 17,
		fontWeight: '600',
	},
});
