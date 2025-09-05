import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../features/users/usersSlice';
import UserCard from '@/components/UserCard';
import { useNavigation } from '@react-navigation/native';
import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis } from 'recharts';

export default function Home() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { users, status, error } = useSelector((state) => state.users);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  const handleSeeMore = () => {
    setVisibleCount(users.length);
  };

  const handleDetailPress = () => {
    navigation.navigate('Detail', { users: users });
  };

  const chartData = Array.from({ length: Math.min(visibleCount, users.length) + 1 }, (_, i) => ({
    name: i.toString(),
    count: i,
  }));

  return (
    <View style={styles.container}>
      {status === 'loading' ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="black" />
          <Text>Loading data...</Text>
        </View>
      ) : status === 'failed' ? (
        <View style={styles.loadingContainer}>
          <Text>Error: {error}</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.contentWrapper}>
            <View style={styles.header}>
              <TouchableOpacity style={styles.detailButton} onPress={handleDetailPress}>
                <Text style={styles.detailButtonText}>Detail</Text>
              </TouchableOpacity>
              <Text style={styles.heading}>People's Dashboard</Text>
            </View>
            <View style={styles.wrapper}>
              <Text style={styles.chartTitle}>Displayed Users Count</Text>
              <View style={styles.chartContainer}>
                <LineChart
                  width={600}
                  height={300}
                  data={chartData}
                  margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
                >
                  <CartesianGrid stroke="#ccc" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Legend />
                  <Line type="monotone" dataKey="count" stroke="#8884d8" />
                </LineChart>
              </View>
              {users.length > 0 ? (
                <>
                  <View style={styles.grid}>
                    {users.slice(0, visibleCount).map((item, index) => (
                      <UserCard
                        key={item.id ? item.id.toString() : index.toString()}
                        user={item}
                      />
                    ))}
                  </View>
                  {visibleCount < users.length && (
                    <TouchableOpacity style={styles.seeMoreButton} onPress={handleSeeMore}>
                      <Text style={styles.seeMoreText}>See More</Text>
                    </TouchableOpacity>
                  )}
                </>
              ) : (
                <Text style={styles.emptyText}>No users found</Text>
              )}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    alignItems: 'center',
  },
  contentWrapper: {
    width: 960,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 960,
    paddingHorizontal: 8,
    paddingVertical: 28,
  },
  detailButton: {
    backgroundColor: '#28a745',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  detailButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  heading: {
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    flex: 1,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  wrapper: {
    width: 960,
    paddingHorizontal: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },
  seeMoreButton: {
    alignSelf: 'center',
    backgroundColor: '#007bff',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 20,
  },
  seeMoreText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  closeButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#dc3545',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: { // New style for loading indicator
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});