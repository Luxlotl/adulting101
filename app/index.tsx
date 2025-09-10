import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Dimensions, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const isSmallScreen = screenWidth < 375;
const isAndroid = Platform.OS === 'android';

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header with Profile */}
        <View style={styles.headerSection}>
          <View style={styles.profileRow}>
            <Image
              source={require('@/assets/images/icon.png')}
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.profileInfo} onPress={() => router.push('/(tabs)/profilesetting')}>
              <Text style={styles.helloText}>HELLO, JOHN!</Text>
              <Text style={styles.subInfoText}>Some Info Here</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color="#0C2057" />
            </TouchableOpacity>
          </View>
        </View>

        {/* SSS ID Progress Section */}
        <View style={styles.sssCard}>
          <Text style={styles.sssTitle}>SSS ID</Text>
          <Text style={styles.sssProgress}>3/8 Requirements</Text>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
          </View>
        </View>

        {/* Recently Acquired ID Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Recently Acquired ID</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            <View style={styles.idCard}>
              <View style={styles.idCardHeader}>
                <Text style={styles.idCardTitle}>NATIONAL ID</Text>
                <View style={styles.activeTag}>
                  <Text style={styles.activeTagText}>Active</Text>
                </View>
              </View>
              <Text style={styles.idCardLocation}>Dasmarinas City</Text>
              <View style={styles.idCardDetails}>
                <View style={styles.idCardDetailColumn}>
                  <Text style={styles.idCardDetail}>Acquired: 9/17/2024</Text>
                  <Text style={styles.idCardDetail}>Expires: No expiration</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.idCard}>
              <View style={styles.idCardHeader}>
                <Text style={styles.idCardTitle}>PHILHEALTH</Text>
                <View style={styles.activeTag}>
                  <Text style={styles.activeTagText}>Active</Text>
                </View>
              </View>
              <Text style={styles.idCardLocation}>Dasmarinas City</Text>
              <View style={styles.idCardDetails}>
                <View style={styles.idCardDetailColumn}>
                  <Text style={styles.idCardDetail}>Acquired: 9/17/2024</Text>
                  <Text style={styles.idCardDetail}>Expires: No expiration</Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Recommended IDs Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Recommended IDs</Text>
          <View style={styles.recommendedCard}>
            <Text style={styles.recommendedTitle}>1. Passport</Text>
            <Text style={styles.recommendedDescription}>
              It's your strongest proof of citizenship and identity, required for international travel, and widely accepted in banks and embassies.
            </Text>
            <TouchableOpacity style={styles.moreButton}>
              <Text style={styles.moreButtonText}>more</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Trending Topics Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.trendingHeader}>
            <Text style={styles.sectionTitle}>Trending Topics</Text>
            <Ionicons name="trending-up" size={20} color="#0C2057" />
          </View>
          
          <View style={styles.topicItem}>
            <View style={styles.topicHeader}>
              <Text style={styles.topicTitle}>New Digital Passport Updates</Text>
              <View style={styles.hotTag}>
                <Ionicons name="flame" size={12} color="#FFFFFF" />
                <Text style={styles.hotTagText}>Hot</Text>
              </View>
            </View>
            <View style={styles.topicStats}>
              <View style={styles.statItem}>
                <Ionicons name="chatbubble-outline" size={16} color="#687076" />
                <Text style={styles.statText}>24 replies</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statText}>13 people</Text>
              </View>
            </View>
          </View>

          <View style={styles.topicItem}>
            <Text style={styles.topicTitle}>Mobile ID Security Tips</Text>
            <View style={styles.topicStats}>
              <View style={styles.statItem}>
                <Ionicons name="chatbubble-outline" size={16} color="#687076" />
                <Text style={styles.statText}>9 replies</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statText}>5 people</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Bottom spacing for navigation bar */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Navigation Bar - Floating Island */}
      <View style={styles.bottomNavContainer}>
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="home-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="card-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="location-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(tabs)/CommunityPage')}>
            <Ionicons name="chatbubble-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: isSmallScreen ? 16 : 20,
  },
  headerSection: {
    backgroundColor: '#FFFFFF',
    paddingTop: isSmallScreen ? 20 : 25,
    paddingBottom: isSmallScreen ? 20 : 25,
    paddingHorizontal: isSmallScreen ? 16 : 20,
    marginTop: isSmallScreen ? 10 : 15,
    marginHorizontal: isSmallScreen ? -16 : -20,
    borderRadius: 20,
    marginBottom: 20,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: isSmallScreen ? 50 : 60,
    height: isSmallScreen ? 50 : 60,
    borderRadius: isSmallScreen ? 25 : 30,
    marginRight: isSmallScreen ? 12 : 15,
  },
  profileInfo: {
    flex: 1,
  },
  helloText: {
    fontSize: isSmallScreen ? 18 : 22,
    fontWeight: 'bold',
    color: '#0C2057',
    marginBottom: 4,
  },
  subInfoText: {
    fontSize: isSmallScreen ? 12 : 14,
    color: '#687076',
  },
  notificationButton: {
    padding: 8,
  },
  sssCard: {
    backgroundColor: '#E6EEFF',
    borderRadius: 16,
    padding: isSmallScreen ? 16 : 20,
    marginBottom: 20,
  },
  sssTitle: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: 'bold',
    color: '#0C2057',
    marginBottom: 8,
  },
  sssProgress: {
    fontSize: isSmallScreen ? 14 : 16,
    color: '#0C2057',
    marginBottom: 12,
  },
  progressBarContainer: {
    width: '100%',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#D1D5DB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '37.5%', // 3/8 = 37.5%
    backgroundColor: '#0C2057',
    borderRadius: 4,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: 'bold',
    color: '#0C2057',
    marginBottom: 12,
  },
  trendingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  horizontalScroll: {
    marginHorizontal: -4,
  },
  idCard: {
    backgroundColor: '#0C2057',
    borderRadius: 16,
    padding: isSmallScreen ? 16 : 20,
    marginRight: 12,
    width: isSmallScreen ? 200 : 220,
    minHeight: 140,
  },
  idCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  idCardTitle: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  activeTag: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeTagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  idCardLocation: {
    fontSize: isSmallScreen ? 12 : 14,
    color: '#FFFFFF',
    marginBottom: 12,
    opacity: 0.9,
  },
  idCardDetails: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  idCardDetailColumn: {
    flexDirection: 'column',
    gap: 4,
  },
  idCardDetail: {
    fontSize: isSmallScreen ? 10 : 12,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  recommendedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: isSmallScreen ? 16 : 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  recommendedTitle: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: 'bold',
    color: '#0C2057',
    marginBottom: 8,
  },
  recommendedDescription: {
    fontSize: isSmallScreen ? 12 : 14,
    color: '#6B7280',
    lineHeight: isSmallScreen ? 18 : 20,
    marginBottom: 12,
  },
  moreButton: {
    alignSelf: 'flex-end',
  },
  moreButtonText: {
    fontSize: isSmallScreen ? 12 : 14,
    color: '#0C2057',
    fontWeight: '600',
  },
  topicItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  topicHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  topicTitle: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: '600',
    color: '#0C2057',
    flex: 1,
    marginRight: 8,
  },
  hotTag: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  hotTagText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  topicStats: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: isSmallScreen ? 11 : 12,
    color: '#6B7280',
  },
  bottomSpacing: {
    height: 120,
  },
  bottomNavContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#0C2057',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 15,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    padding: 10,
  },
});
