import { Image, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';


const defaultImage = require('../../assets/images/person.jpg');

export default function UserCard({ user }) {
  return (
    <View style={styles.card}>
      <Image
        source={user.image ? { uri: user.image } : defaultImage}
        style={styles.image}
      />
      <View style={styles.fieldsContainer}>
        <View style={styles.field}>
          <Icon name="person" size={18} color="#333" style={styles.icon} />
          <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
            {user.name || 'Unknown'}
          </Text>
        </View>
        <View style={styles.field}>
          <Icon name="email" size={18} color="#333" style={styles.icon} />
          <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
            {user.email || 'No email'}
          </Text>
        </View>
        <View style={styles.field}>
          <Icon name="phone" size={18} color="#333" style={styles.icon} />
          <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
            {user.phone || 'No phone'}
          </Text>
        </View>
        <View style={styles.field}>
          <Icon name="account-circle" size={18} color="#333" style={styles.icon} />
          <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
            {user.username || 'No username'}
          </Text>
        </View>
        <View style={styles.field}>
          <Icon name="public" size={18} color="#333" style={styles.icon} />
          <Text style={styles.text} numberOfLines={1} ellipsizeMode="tail">
            {user.website || 'No website'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 300,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    margin: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 25,
    marginBottom: 10,
  },
  fieldsContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 4,
  },
  icon: {
    marginRight: 8,
  },
  text: {
    fontSize: 14, 
    color: '#333',
    flex: 1,
  },
});