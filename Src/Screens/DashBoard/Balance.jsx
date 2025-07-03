import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import color from '../../Assets/colors/colors';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import SearchHeader from './SearchHeader';



const Balance = () => {
  // Initialize filteredData with dummyData to show all data on component mount
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    fetchdata(); // Removed setFilteredData(dummyData) to avoid showing dummy data
  }, []);

  const fetchdata = async () => {
    try {
      const response = await fetch(`https://theskilledman.com/api/provider-transactions/${global.id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      const transactions = result.data || []; // Make sure it's an array
      setFilteredData(transactions);
      console.log('Fetched transactions:', transactions);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  
  //   try {
  //     const response = await fetch('https://theskilledman.com/api/provider-transactions');
  //     if (!response.ok) {
  //       throw new Error(`HTTP error! status: ${response.status}`);
  //     }
  //     const data = await response.json();
  //     setFilteredData(data);
  //     console.log('Fetched data:', data); // Log the fetched data
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
  //   }
  // };
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      // Show all data if the search query is empty
      fetchdata();
    } else {
      // Filter data based on the search query
      const filtered = filteredData.filter((item) =>
        item.user_name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredData(filtered);      
    }
  };

  // Handle search icon press
  const handleSearchIconPress = () => {
    if (searchQuery.trim() === '') {
      // Reset to show all data when the search icon is pressed with an empty query
      fetchdata();
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image
          source={require('../../Assets/Images/logo.png')}
          style={{ width: 50, height: 50, borderRadius: 25 }}
        />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.name}>{item.user_name}</Text>
          <Text style={styles.balance}>{item.date}</Text>
        </View>
      </View>
      <View>
        <Text style={styles.name}>Balance:</Text>
        <Text style={styles.balance}>
          <FontAwesome6 name="registered" color={color.defalt} size={15} /> {item.amount}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      {/* Pass search handlers to SearchHeader */}
      <SearchHeader
        onSearch={handleSearch}
        searchQuery={searchQuery}
        onSearchIconPress={handleSearchIconPress}
      />
      <View style={{ marginTop: 30 }}>
        {/* FlatList renders filteredData */}
        <FlatList
          data={filteredData} // Use filteredData to show all or filtered items
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </View>
  );
};

export default Balance;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    elevation: 2,
    marginBottom: 10,
    marginTop: 10,
    alignSelf: 'center',
    width: '90%',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: color.defalt,
    marginBottom: 8,
    marginTop: 4,
  },
  balance: {
    fontSize: 16,
    fontWeight: '400',
  },
});