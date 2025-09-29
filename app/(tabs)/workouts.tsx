import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Target, Heart, Zap, Flower2, Clock, ListFilter as Filter, Search } from 'lucide-react-native';

interface Workout {
  id: string;
  title: string;
  category: string;
  duration: string;
  exercises: number;
  difficulty: string;
  calories: number;
  equipment: string;
  gradient: string[];
  icon: React.ReactNode;
}

export default function WorkoutsScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Strength', 'Cardio', 'HIIT', 'Yoga'];

  const workouts: Workout[] = [
    {
      id: '1',
      title: 'Full Body Strength',
      category: 'Strength',
      duration: '45 min',
      exercises: 12,
      difficulty: 'Intermediate',
      calories: 320,
      equipment: 'Dumbbells',
      gradient: ['#FF6B35', '#F7931E'],
      icon: <Target size={24} color="#FFFFFF" />,
    },
    {
      id: '2',
      title: 'Cardio Fat Burner',
      category: 'Cardio',
      duration: '30 min',
      exercises: 10,
      difficulty: 'Beginner',
      calories: 280,
      equipment: 'None',
      gradient: ['#E74C3C', '#C0392B'],
      icon: <Heart size={24} color="#FFFFFF" />,
    },
    {
      id: '3',
      title: 'HIIT Blast',
      category: 'HIIT',
      duration: '20 min',
      exercises: 8,
      difficulty: 'Advanced',
      calories: 350,
      equipment: 'None',
      gradient: ['#9B59B6', '#8E44AD'],
      icon: <Zap size={24} color="#FFFFFF" />,
    },
    {
      id: '4',
      title: 'Morning Yoga Flow',
      category: 'Yoga',
      duration: '35 min',
      exercises: 15,
      difficulty: 'Beginner',
      calories: 150,
      equipment: 'Yoga Mat',
      gradient: ['#2ECC71', '#27AE60'],
      icon: <Flower2 size={24} color="#FFFFFF" />,
    },
    {
      id: '5',
      title: 'Upper Body Focus',
      category: 'Strength',
      duration: '25 min',
      exercises: 8,
      difficulty: 'Intermediate',
      calories: 200,
      equipment: 'Dumbbells',
      gradient: ['#FF6B35', '#F7931E'],
      icon: <Target size={24} color="#FFFFFF" />,
    },
    {
      id: '6',
      title: 'Tabata Challenge',
      category: 'HIIT',
      duration: '16 min',
      exercises: 6,
      difficulty: 'Advanced',
      calories: 250,
      equipment: 'None',
      gradient: ['#9B59B6', '#8E44AD'],
      icon: <Zap size={24} color="#FFFFFF" />,
    },
  ];

  const filteredWorkouts = selectedCategory === 'All' 
    ? workouts 
    : workouts.filter(workout => workout.category === selectedCategory);

  const renderWorkoutCard = (workout: Workout) => (
    <TouchableOpacity key={workout.id} style={styles.workoutCard}>
      <LinearGradient
        colors={workout.gradient}
        style={styles.workoutGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.workoutHeader}>
          <View style={styles.workoutIcon}>
            {workout.icon}
          </View>
          <View style={styles.workoutInfo}>
            <Text style={styles.workoutTitle}>{workout.title}</Text>
            <Text style={styles.workoutCategory}>{workout.category}</Text>
          </View>
          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyText}>{workout.difficulty}</Text>
          </View>
        </View>
        
        <View style={styles.workoutDetails}>
          <View style={styles.detailItem}>
            <Clock size={14} color="#FFFFFF" />
            <Text style={styles.detailText}>{workout.duration}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailText}>{workout.exercises} exercises</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailText}>{workout.calories} cal</Text>
          </View>
        </View>

        <View style={styles.equipmentRow}>
          <Text style={styles.equipmentLabel}>Equipment: </Text>
          <Text style={styles.equipmentText}>{workout.equipment}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Workouts</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Search size={20} color="#8E8E93" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Filter size={20} color="#8E8E93" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive
            ]}
            onPress={() => setSelectedCategory(category)}>
            <Text style={[
              styles.categoryChipText,
              selectedCategory === category && styles.categoryChipTextActive
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.workoutsScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.workoutsContainer}>
          {filteredWorkouts.map(renderWorkoutCard)}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoriesScroll: {
    marginBottom: 20,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  categoryChipActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  workoutsScroll: {
    flex: 1,
  },
  workoutsContainer: {
    paddingHorizontal: 20,
    gap: 16,
    paddingBottom: 20,
  },
  workoutCard: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  workoutGradient: {
    padding: 20,
  },
  workoutHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  workoutIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  workoutCategory: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  difficultyBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  workoutDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  equipmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  equipmentLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.7,
  },
  equipmentText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});