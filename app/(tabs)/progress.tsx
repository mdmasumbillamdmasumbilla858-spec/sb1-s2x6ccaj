import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  TrendingUp,
  Calendar,
  Flame,
  Clock,
  Target,
  Award
} from 'lucide-react-native';

interface ProgressStat {
  id: string;
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  gradient: string[];
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  completed: boolean;
}

export default function ProgressScreen() {
  const stats: ProgressStat[] = [
    {
      id: '1',
      title: 'Total Workouts',
      value: '47',
      change: '+12 this week',
      icon: <Target size={24} color="#FFFFFF" />,
      gradient: ['#FF6B35', '#F7931E'],
    },
    {
      id: '2',
      title: 'Calories Burned',
      value: '12,450',
      change: '+2,340 this week',
      icon: <Flame size={24} color="#FFFFFF" />,
      gradient: ['#E74C3C', '#C0392B'],
    },
    {
      id: '3',
      title: 'Active Minutes',
      value: '1,875',
      change: '+425 this week',
      icon: <Clock size={24} color="#FFFFFF" />,
      gradient: ['#4A90E2', '#357ABD'],
    },
    {
      id: '4',
      title: 'Current Streak',
      value: '12 days',
      change: 'Personal best!',
      icon: <TrendingUp size={24} color="#FFFFFF" />,
      gradient: ['#2ECC71', '#27AE60'],
    },
  ];

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Workout',
      description: 'Complete your first workout',
      icon: <Target size={20} color="#FF6B35" />,
      completed: true,
    },
    {
      id: '2',
      title: 'Week Warrior',
      description: 'Complete 7 workouts in a week',
      icon: <Calendar size={20} color="#FF6B35" />,
      completed: true,
    },
    {
      id: '3',
      title: 'Calorie Crusher',
      description: 'Burn 1000 calories in a single workout',
      icon: <Flame size={20} color="#FF6B35" />,
      completed: true,
    },
    {
      id: '4',
      title: 'Consistency King',
      description: 'Maintain a 30-day streak',
      icon: <TrendingUp size={20} color="#8E8E93" />,
      completed: false,
    },
    {
      id: '5',
      title: 'HIIT Master',
      description: 'Complete 20 HIIT workouts',
      icon: <Award size={20} color="#8E8E93" />,
      completed: false,
    },
  ];

  const weeklyData = [
    { day: 'Mon', workouts: 2, calories: 320 },
    { day: 'Tue', workouts: 1, calories: 250 },
    { day: 'Wed', workouts: 0, calories: 0 },
    { day: 'Thu', workouts: 2, calories: 480 },
    { day: 'Fri', workouts: 1, calories: 180 },
    { day: 'Sat', workouts: 3, calories: 650 },
    { day: 'Sun', workouts: 1, calories: 220 },
  ];

  const maxWorkouts = Math.max(...weeklyData.map(d => d.workouts));

  const renderStatCard = (stat: ProgressStat) => (
    <View key={stat.id} style={styles.statCard}>
      <LinearGradient
        colors={stat.gradient}
        style={styles.statGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.statIcon}>
          {stat.icon}
        </View>
        <Text style={styles.statValue}>{stat.value}</Text>
        <Text style={styles.statTitle}>{stat.title}</Text>
        <Text style={styles.statChange}>{stat.change}</Text>
      </LinearGradient>
    </View>
  );

  const renderAchievement = (achievement: Achievement) => (
    <View key={achievement.id} style={[
      styles.achievementCard,
      achievement.completed && styles.achievementCompleted
    ]}>
      <View style={[
        styles.achievementIcon,
        achievement.completed && styles.achievementIconCompleted
      ]}>
        {achievement.icon}
      </View>
      <View style={styles.achievementInfo}>
        <Text style={[
          styles.achievementTitle,
          achievement.completed && styles.achievementTitleCompleted
        ]}>
          {achievement.title}
        </Text>
        <Text style={styles.achievementDescription}>
          {achievement.description}
        </Text>
      </View>
      {achievement.completed && (
        <View style={styles.completedBadge}>
          <Award size={16} color="#FFFFFF" />
        </View>
      )}
    </View>
  );

  const renderWeeklyChart = () => (
    <View style={styles.chartContainer}>
      <Text style={styles.chartTitle}>This Week's Activity</Text>
      <View style={styles.chart}>
        {weeklyData.map((data, index) => (
          <View key={index} style={styles.chartDay}>
            <View style={styles.chartBars}>
              <View 
                style={[
                  styles.chartBar,
                  { 
                    height: Math.max((data.workouts / maxWorkouts) * 60, 4),
                    backgroundColor: '#FF6B35' 
                  }
                ]} 
              />
            </View>
            <Text style={styles.chartDayLabel}>{data.day}</Text>
            <Text style={styles.chartDayValue}>{data.workouts}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Progress</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Stats Grid */}
        <View style={styles.statsContainer}>
          {stats.map(renderStatCard)}
        </View>

        {/* Weekly Chart */}
        {renderWeeklyChart()}

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsContainer}>
            {achievements.map(renderAchievement)}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  scrollView: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    width: '48%',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statGradient: {
    padding: 16,
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: 8,
  },
  statChange: {
    fontSize: 10,
    color: '#FFFFFF',
    opacity: 0.7,
    textAlign: 'center',
  },
  chartContainer: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 100,
  },
  chartDay: {
    alignItems: 'center',
    flex: 1,
  },
  chartBars: {
    height: 60,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  chartBar: {
    width: 20,
    borderRadius: 10,
    minHeight: 4,
  },
  chartDayLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 2,
  },
  chartDayValue: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FF6B35',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  achievementsContainer: {
    gap: 12,
  },
  achievementCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  achievementCompleted: {
    backgroundColor: '#F0F9F5',
    borderWidth: 1,
    borderColor: '#2ECC71',
  },
  achievementIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  achievementIconCompleted: {
    backgroundColor: '#E8F5E8',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  achievementTitleCompleted: {
    color: '#2ECC71',
  },
  achievementDescription: {
    fontSize: 14,
    color: '#8E8E93',
  },
  completedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#2ECC71',
    justifyContent: 'center',
    alignItems: 'center',
  },
});