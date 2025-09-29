import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Target, 
  Heart, 
  Zap,
  Flower2,
  Play,
  Clock,
  Star,
  Flame
} from 'lucide-react-native';
import { LogoComponent } from '../components/LogoComponent';

interface WorkoutCategory {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  icon: React.ReactNode;
  gradient: string[];
}

interface QuickWorkout {
  id: string;
  title: string;
  duration: string;
  exercises: number;
  rating: number;
}

export default function HomeScreen() {
  const categories: WorkoutCategory[] = [
    {
      id: '1',
      title: 'Strength Training',
      description: 'Build muscle and increase power',
      duration: '30-45 min',
      difficulty: 'Intermediate',
      icon: <Target size={28} color="#FFFFFF" />,
      gradient: ['#FF6B35', '#F7931E'],
    },
    {
      id: '2',
      title: 'Cardio Blast',
      description: 'Burn calories and boost endurance',
      duration: '20-30 min',
      difficulty: 'Beginner',
      icon: <Heart size={28} color="#FFFFFF" />,
      gradient: ['#E74C3C', '#C0392B'],
    },
    {
      id: '3',
      title: 'HIIT Workout',
      description: 'High intensity interval training',
      duration: '15-25 min',
      difficulty: 'Advanced',
      icon: <Zap size={28} color="#FFFFFF" />,
      gradient: ['#9B59B6', '#8E44AD'],
    },
    {
      id: '4',
      title: 'Yoga & Stretch',
      description: 'Improve flexibility and mindfulness',
      duration: '25-40 min',
      difficulty: 'Beginner',
      icon: <Flower2 size={28} color="#FFFFFF" />,
      gradient: ['#2ECC71', '#27AE60'],
    },
  ];

  const quickWorkouts: QuickWorkout[] = [
    {
      id: '1',
      title: '7-Minute Morning Boost',
      duration: '7 min',
      exercises: 12,
      rating: 4.8,
    },
    {
      id: '2',
      title: 'Quick Core Burn',
      duration: '10 min',
      exercises: 8,
      rating: 4.9,
    },
    {
      id: '3',
      title: 'Evening Stretch',
      duration: '15 min',
      exercises: 6,
      rating: 4.7,
    },
  ];

  const renderCategoryCard = (category: WorkoutCategory) => (
    <TouchableOpacity key={category.id} style={styles.categoryCard}>
      <LinearGradient
        colors={category.gradient}
        style={styles.categoryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.categoryContent}>
          <View style={styles.categoryIcon}>
            {category.icon}
          </View>
          <View style={styles.categoryInfo}>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <Text style={styles.categoryDescription}>{category.description}</Text>
            <View style={styles.categoryMeta}>
              <View style={styles.metaItem}>
                <Clock size={14} color="#FFFFFF" />
                <Text style={styles.metaText}>{category.duration}</Text>
              </View>
              <View style={styles.difficultyBadge}>
                <Text style={styles.difficultyText}>{category.difficulty}</Text>
              </View>
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderQuickWorkout = (workout: QuickWorkout) => (
    <TouchableOpacity key={workout.id} style={styles.quickWorkoutCard}>
      <View style={styles.quickWorkoutContent}>
        <View style={styles.quickWorkoutInfo}>
          <Text style={styles.quickWorkoutTitle}>{workout.title}</Text>
          <View style={styles.quickWorkoutMeta}>
            <View style={styles.metaItem}>
              <Clock size={12} color="#8E8E93" />
              <Text style={styles.quickMetaText}>{workout.duration}</Text>
            </View>
            <View style={styles.metaItem}>
              <Target size={12} color="#8E8E93" />
              <Text style={styles.quickMetaText}>{workout.exercises} exercises</Text>
            </View>
            <View style={styles.metaItem}>
              <Star size={12} color="#FFD700" />
              <Text style={styles.quickMetaText}>{workout.rating}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.playButton}>
          <Play size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <LogoComponent />
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>Welcome back!</Text>
            <Text style={styles.subtitleText}>Ready for your workout?</Text>
          </View>
        </View>

        {/* Stats Card */}
        <View style={styles.statsCard}>
          <LinearGradient
            colors={['#4A90E2', '#357ABD']}
            style={styles.statsGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}>
            <View style={styles.statsContent}>
              <View style={styles.statItem}>
                <Flame size={24} color="#FFFFFF" />
                <Text style={styles.statValue}>247</Text>
                <Text style={styles.statLabel}>Calories Today</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Target size={24} color="#FFFFFF" />
                <Text style={styles.statValue}>12</Text>
                <Text style={styles.statLabel}>Workouts This Week</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Workout Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Workout Categories</Text>
          <View style={styles.categoriesContainer}>
            {categories.map(renderCategoryCard)}
          </View>
        </View>

        {/* Quick Workouts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Workouts</Text>
          <View style={styles.quickWorkoutsContainer}>
            {quickWorkouts.map(renderQuickWorkout)}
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
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  welcomeSection: {
    marginTop: 16,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitleText: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '400',
  },
  statsCard: {
    marginHorizontal: 20,
    marginVertical: 20,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statsGradient: {
    padding: 20,
  },
  statsContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#FFFFFF',
    opacity: 0.3,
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
  categoriesContainer: {
    gap: 16,
  },
  categoryCard: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  categoryGradient: {
    padding: 20,
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 12,
  },
  categoryMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  difficultyBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  quickWorkoutsContainer: {
    gap: 12,
  },
  quickWorkoutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  quickWorkoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quickWorkoutInfo: {
    flex: 1,
  },
  quickWorkoutTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  quickWorkoutMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  quickMetaText: {
    fontSize: 12,
    color: '#8E8E93',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
});