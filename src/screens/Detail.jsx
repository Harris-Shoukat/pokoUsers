import { StyleSheet, Text, View } from 'react-native';
import UserTable from '../components/UserTable';

export default function DetailScreen({ route }) {
  const { users } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Users</Text>
      {users && users.length > 0 ? (
        <UserTable users={users} />
      ) : (
        <Text>No users available.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});