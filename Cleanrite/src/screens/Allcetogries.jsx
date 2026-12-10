import { View, Text, FlatList, Image, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Allcetogries = () => {

     const [categories, setCategories] = useState([]);
     const [loading, setLoading] = useState(true);
     useEffect(() => {
        fetchCategories();
      }, []);
    
      const fetchCategories = async () => {
        try {
          const response = await axios.get('https://cleanrite-backend.vercel.app/api/categories/all');
          setCategories(response.data.categories);
          
        } catch (error) {
          console.error('Error fetching categories:', error);
        } finally {
          setLoading(false);
        }
      };
  return (
    <View style={styles.container}>
      <Text style={{fontSize:18, fontWeight:'700'}}>Service Exclusions </Text>
      <FlatList horizontal showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.siglecategory}>
            <Image style={styles.img} source={{ uri: item.imageUrl }} />
            <Text style={styles.cTxt}>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No categories found ads</Text>}
      />
    </View>
  )
}


const styles = StyleSheet.create({
    container:{
        padding:20
    },
    siglecategory:{
        display:'flex',
        gap:10,
        marginRight:20,
        marginTop:10,
        justifyContent:'center',
        alignItems:'center'
    },
    img:{
        width:80,
        height:80,
        borderRadius:200
    },
    cTxt:{
        textAlign:'center'
    }
    
})
export default Allcetogries