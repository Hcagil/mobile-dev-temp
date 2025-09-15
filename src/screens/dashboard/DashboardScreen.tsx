import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import Button from '../../components/common/Button';

const DashboardScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>ESD CRM Dashboard</Text>
        <Text style={styles.subtitle}>Welcome to your CRM dashboard</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>Active Leads</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>156</Text>
            <Text style={styles.statLabel}>Customers</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Tasks Today</Text>
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <Button
            title="Add New Lead"
            onPress={() => console.log('Add Lead pressed')}
            style={styles.actionButton}
            testID="add-lead-button"
          />
          <Button
            title="View Customers"
            onPress={() => console.log('View Customers pressed')}
            variant="outline"
            style={styles.actionButton}
            testID="view-customers-button"
          />
          <Button
            title="My Tasks"
            onPress={() => console.log('My Tasks pressed')}
            variant="secondary"
            style={styles.actionButton}
            testID="my-tasks-button"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 32,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
  actionsContainer: {
    gap: 16,
  },
  actionButton: {
    marginBottom: 8,
  },
});

export default DashboardScreen;
