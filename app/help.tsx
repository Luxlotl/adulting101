import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FaqItem {
	question: string;
	answer: string;
}

interface FaqSection {
	title: string;
	items: FaqItem[];
}

const FAQS: FaqSection[] = [
	{
		title: 'Getting Started',
		items: [
			{ question: 'How do I sign up and verify my account?', answer: 'Go to Sign Up, fill the form, confirm via email, then log in.' },
			{ question: 'How do I upload my government ID?', answer: 'Open My Profile → Documents → Upload ID and follow prompts.' },
		],
	},
	{
		title: 'Using the Roadmap',
		items: [
			{ question: 'How do I navigate the roadmap?', answer: 'Use the dashboard cards; tap a topic to expand tasks.' },
			{ question: 'How do I track my progress?', answer: 'Your progress bar updates as you complete tasks.' },
		],
	},
	{
		title: 'Exams and Assessments',
		items: [
			{ question: 'How do I take an exam?', answer: 'Open your choosen ID → Exams → choose an exam and start.' },
			{ question: 'How do I view my exam results?', answer: 'Results appear after submission in the Exams section.' },
		],
	},
	{
		title: 'Community & Rules',
		items: [
			{ question: 'What are the community rules?', answer: 'Be respectful, no spam, follow topic guidelines.' },
			{ question: 'How do I report inappropriate behavior?', answer: 'Tap the three dots on a post → Report.' },
		],
	},
	{
		title: 'Policies & Guidelines',
		items: [
			{ question: 'Terms and Conditions', answer: 'See Policies → Terms and Conditions for full details.' },
			{ question: 'Privacy Policy', answer: 'We only collect minimal data; see Policies → Privacy Policy.' },
			{ question: 'Data Protection Information', answer: 'We encrypt sensitive data at rest and in transit.' },
		],
	},
];

export default function HelpScreen() {
	const [openSectionIndex, setOpenSectionIndex] = useState<number | null>(0);
	const [openQuestion, setOpenQuestion] = useState<Record<string, boolean>>({});

	const toggleSection = (index: number) => {
		setOpenSectionIndex((prev) => (prev === index ? null : index));
	};

	const toggleQuestion = (key: string) => {
		setOpenQuestion((prev) => ({ ...prev, [key]: !prev[key] }));
	};

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.headerRow}>
				<TouchableOpacity onPress={() => router.push('/(tabs)/profilesetting')}>
					<Ionicons name="chevron-back" size={22} color="#0C2057" />
				</TouchableOpacity>
				<Text style={styles.headerTitle}>Help and Support</Text>
				<View style={{ width: 22 }} />
			</View>
			<ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
				<Text style={styles.sectionHeading}>FAQS</Text>
				{FAQS.map((section, sIdx) => {
					const isOpen = openSectionIndex === sIdx;
					return (
						<View key={section.title} style={styles.sectionCard}>
							<TouchableOpacity style={styles.sectionHeader} onPress={() => toggleSection(sIdx)}>
								<Text style={styles.sectionTitle}>{section.title}</Text>
								<Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={18} color="#0C2057" />
							</TouchableOpacity>
							{isOpen && (
								<View style={styles.itemsWrap}>
									{section.items.map((it, iIdx) => {
										const key = `${sIdx}-${iIdx}`;
										const qOpen = !!openQuestion[key];
										return (
											<View key={key} style={styles.itemBlock}>
												<TouchableOpacity style={styles.itemHeader} onPress={() => toggleQuestion(key)}>
													<Text style={styles.itemQuestion}>{it.question}</Text>
													<Ionicons name={qOpen ? 'remove' : 'add'} size={16} color="#0C2057" />
												</TouchableOpacity>
												{qOpen && <Text style={styles.itemAnswer}>{it.answer}</Text>}
											</View>
										);
									})}
								</View>
							)}
						</View>
					);
				})}

				<Text style={styles.sectionHeading}>Contact Support</Text>
				<View style={styles.contactRow}>
					<TouchableOpacity style={styles.contactBtn}>
						<Ionicons name="mail-outline" size={14} color="#0C2057" />
						<Text style={styles.contactText}>Contact Form</Text>
					</TouchableOpacity>
					<TouchableOpacity style={styles.contactBtn}>
						<Ionicons name="chatbubble-ellipses-outline" size={14} color="#0C2057" />
						<Text style={styles.contactText}>AI Chatbot</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const { width: screenWidth } = Dimensions.get('window');
const isSmallScreen = screenWidth < 375;
const isAndroid = Platform.OS === 'android';

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#FFFFFF', paddingHorizontal: isSmallScreen ? 12 : isAndroid ? 16 : 20 },
	headerRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: isSmallScreen ? 8 : isAndroid ? 12 : 16 },
	headerTitle: { flex: 1, textAlign: 'center', fontSize: isSmallScreen ? 18 : isAndroid ? 20 : 22, fontWeight: '700', color: '#0C2057' },
	content: { paddingBottom: isSmallScreen ? 16 : 24 },
	sectionHeading: { fontSize: isSmallScreen ? 16 : 18, fontWeight: '700', color: '#0C2057', marginTop: isSmallScreen ? 10 : 12, marginBottom: isSmallScreen ? 6 : 8 },
	sectionCard: { backgroundColor: '#F8FAFC', borderRadius: 12, marginBottom: isSmallScreen ? 8 : 10, borderWidth: 1, borderColor: '#E2E8F0' },
	sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: isSmallScreen ? 10 : 12, paddingHorizontal: isSmallScreen ? 10 : 12 },
	sectionTitle: { fontSize: isSmallScreen ? 14 : 16, fontWeight: '700', color: '#0C2057' },
	itemsWrap: { paddingHorizontal: isSmallScreen ? 10 : 12, paddingBottom: isSmallScreen ? 10 : 12, gap: 8 },
	itemBlock: { backgroundColor: '#FFFFFF', borderRadius: 10, borderWidth: 1, borderColor: '#F1F5F9', padding: isSmallScreen ? 8 : 10 },
	itemHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
	itemQuestion: { fontSize: isSmallScreen ? 13 : 14, fontWeight: '600', color: '#0C2057', flex: 1, paddingRight: 8 },
	itemAnswer: { marginTop: 6, fontSize: isSmallScreen ? 12 : 13, color: '#334155', lineHeight: isSmallScreen ? 18 : 20 },
	contactRow: { flexDirection: 'row', gap: 12, marginTop: isSmallScreen ? 10 : 12 },
	contactBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: '#CBD5E1', backgroundColor: '#EEF2FF', paddingVertical: isSmallScreen ? 8 : 10, paddingHorizontal: isSmallScreen ? 10 : 12, borderRadius: 30 },
	contactText: { color: '#0C2057', fontWeight: '600', fontSize: isSmallScreen ? 12 : 13 },
});
