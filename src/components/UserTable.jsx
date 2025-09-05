import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { DataTable } from 'react-native-paper';

export default function UserTable({ users }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={true}>
      <View style={styles.tableWrapper}>
        <DataTable>
          <DataTable.Header>
            <DataTable.Title style={styles.idColumn}>ID</DataTable.Title>
            <DataTable.Title style={styles.column}>Name</DataTable.Title>
            <DataTable.Title style={styles.column}>Email</DataTable.Title>
            <DataTable.Title style={styles.column}>Phone</DataTable.Title>
            <DataTable.Title style={styles.column}>Username</DataTable.Title>
            <DataTable.Title style={styles.column}>Website</DataTable.Title>
            <DataTable.Title style={styles.column}>Address</DataTable.Title>
            <DataTable.Title style={styles.column}>Company</DataTable.Title>
          </DataTable.Header>

          {users.length > 0 ? (
            users.map((user, index) => (
              <DataTable.Row key={user.id ? user.id.toString() : index.toString()}>
                <DataTable.Cell style={styles.idColumn}>{user.id || '-'}</DataTable.Cell>
                <DataTable.Cell style={styles.column} numberOfLines={1}>{user.name || 'Unknown'}</DataTable.Cell>
                <DataTable.Cell style={styles.column} numberOfLines={1}>{user.email || 'No email'}</DataTable.Cell>
                <DataTable.Cell style={styles.column} numberOfLines={1}>{user.phone || 'No phone'}</DataTable.Cell>
                <DataTable.Cell style={styles.column} numberOfLines={1}>{user.username || 'No username'}</DataTable.Cell>
                <DataTable.Cell style={styles.column} numberOfLines={1}>{user.website || 'No website'}</DataTable.Cell>
                <DataTable.Cell style={styles.column} numberOfLines={1}>{user.address?.city || 'No address'}</DataTable.Cell>
                <DataTable.Cell style={styles.column} numberOfLines={1}>{user.company?.name || 'LM'}</DataTable.Cell>
              </DataTable.Row>
            ))
          ) : (
            <Text style={styles.emptyText}>No users available</Text>
          )}
        </DataTable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tableWrapper: {
    maxWidth: 960,
  },
  idColumn: {
    width: 50,
    minWidth: 50,
    justifyContent: 'flex-start',
  },
  column: {
    width: 150,
    minWidth: 200,
    justifyContent: 'flex-start',
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    padding: 20,
  },
});
