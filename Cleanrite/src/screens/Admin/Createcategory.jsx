import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, ActivityIndicator, StyleSheet, TextInput, Button, Alert, Touchable, TouchableOpacity } from 'react-native';
import axios from 'axios';
import { launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/FontAwesome'
const CreateCategory = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [image, setImage] = useState();

  //for update
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editCategoryId, setEditCategoryId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editImage, setEditImage] = useState('');



  // console.log("categories",categories[0]);
  
  const pickImage = () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    };

    launchImageLibrary(options, (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorMessage) {
          console.log('Image picker error: ', response.errorMessage);
        } else {
          const selectedImage = response.assets[0].uri;
          setImage(selectedImage);
        }
      });
    };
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

  const addCategory = async () => {
    if (!name || !image) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const formData = new FormData();
    formData.append('name', name)
    formData.append('image', {
        uri: image,
        type: 'image/jpeg',
        name: 'category_image.jpg',
      });
    try {
      const response = await axios.post('https://cleanrite-backend.vercel.app/api/categories/add', formData, {
        headers:{'Content-Type': 'multipart/form-data',}
      });
      setCategories([...categories, response.data]);
      setName('');
      setImage('');
      Alert.alert('Success', 'Category added successfully');
    } catch (error) {
      console.error('Error adding category:', error);
    }
  };

  const deleteCategory = async (id) => {
    try {
      const response = await axios.delete(`https://cleanrite-backend.vercel.app/api/categories/${id}`);
      Alert.alert('Success', response.data.message || 'Category deleted');
    
      fetchCategories(); 
    } catch (error) {
      console.error('Error deleting category:', error);
      Alert.alert('Error', 'Failed to delete category');
    }
  };

  const openEditModal = (category) => {
    setEditCategoryId(category._id);
    setEditName(category.name);
    setEditImage(category.imageUrl);
    setIsModalVisible(true);
  };

  
  const handleUpdate = async () => {
    try {
      const response = await axios.put(`https://cleanrite-backend.vercel.app/api/categories/${editCategoryId}`, {
        name: editName,
        imageUrl: editImage, 
      });
      setIsModalVisible(false);
      fetchCategories(); // refresh
      Alert.alert('Success', 'Category updated successfully');
    } catch (error) {
      console.error('Error updating category:', error);
      Alert.alert('Error', 'Failed to update category');
    }
  };
  
  
  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.topTitle}>Add New Cetagory</Text>
      <TextInput
        style={styles.input}
        placeholder="Category Name"
        value={name}
        onChangeText={setName}
      />
      <View>
  <TouchableOpacity onPress={pickImage}  style={styles.pickBtn}><Text>Pick An Image</Text></TouchableOpacity>
  {image ? <Image source={{ uri: image }} style={styles.image} /> : null}
</View>
  <TouchableOpacity onPress={addCategory} style={styles.pickBtn}><Text>Add Category</Text></TouchableOpacity>
      <FlatList
        data={categories}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
            <View>
                <Text style={styles.name}>{item.name}</Text>
                <View style={styles.outerIcons}>
                <TouchableOpacity onPress={() => openEditModal(item)} style={styles.editIcon}>
  <Icon style={{color:'white'}} name="edit"/>
</TouchableOpacity>

                    <TouchableOpacity onPress={() => deleteCategory(item._id)} style={styles.DeleteIcon}>
                      <Icon style={{color:'white'}} name="trash"/>
                    </TouchableOpacity>
                </View>
            </View>
          </View>
        )}
      />

{isModalVisible && (
  <View style={styles.modalBackground}>
    <View style={styles.modalContainer}>
      <Text style={{fontSize:18, fontWeight:'bold', marginBottom:10}}>Edit Category</Text>
      <TextInput
        style={styles.input}
        placeholder="Edit Name"
        value={editName}
        onChangeText={setEditName}
      />
      <Image source={{ uri: editImage }} style={styles.image} />

      <View style={{flexDirection:'row', gap:10}}>
        <TouchableOpacity onPress={handleUpdate} style={styles.pickBtn}>
          <Text>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsModalVisible(false)} style={[styles.pickBtn, {backgroundColor:'grey'}]}>
          <Text>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
)}

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3,
    display:"flex",
    flexDirection:'row',
    gap:10
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 8,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  topTitle:{
    textAlign:'center',
    fontSize:22,
    fontWeight:'700',
    paddingVertical:20
  },
  pickBtn:{
    backgroundColor:'lightblue',
    padding:10,
    borderRadius:50,
    alignItems:'center',
    marginBottom:10
  },
  outerIcons:{
    display:'flex',
    flexDirection:'row',
    gap:10,
    marginTop:20
  },
  editIcon:{
    backgroundColor:'blue',
    width:30,
    height:30,
    display:'flex',
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:100
  },
  DeleteIcon:{
    backgroundColor:'red',
    width:30,
    height:30,
    display:'flex',
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:100
  },
  modalBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  
});

export default  CreateCategory;
