import { View, Text, FlatList } from 'react-native'
import React, { useState } from 'react'
import axios from 'axios';

const GettingAllCeatgories = () => {

     const [categories, setCategories] = useState([]);
     const [loading, setLoading] = useState(true);


    useEffect(() => {
        fetchCategories();
      }, []);
    
      const fetchCategories = async () => {
        try {
          const response = await axios.get('https://cleanrite-backend.vercel.app/api/categories/all');
          setCategories(response.data.categories);
          console.log("getting categoriez",response.data);
          
        } catch (error) {
          console.error('Error fetching categories:', error);
        } finally {
          setLoading(false);
        }
      };
  return (
    <View>
      <Text>GettingAllCeatgories</Text>
      <FlatList
        data={categories}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View>
            <Image source={{ uri: item.imageUrl }} style={{ width: 100, height: 100 }} />
            <Text>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No categories found ads</Text>}
      />
    </View>
  )
}

export default GettingAllCeatgories