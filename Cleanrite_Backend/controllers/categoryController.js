import Category from '../models/categoryModel.js';
import {v2 as cloudinary} from 'cloudinary'

export const addCategory = async (req, res) => {
  try {
    const {name} = req.body;
    const image = req.file;
    if (!image) return res.status(400).json({ success: false, message: 'Image is required' });

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(image.path, { folder: 'categories' });

    const newCategory = new Category({
      name,
      imageUrl: result.secure_url,
    });

    await newCategory.save();
    res.status(201).json({ success: true, message: 'Category added successfully', newCategory });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Get all Categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Delete By Id

export const DeleteById = async (req,res) => {
  const {id} = req.params;
  try {
    const deleteCategory = await Category.findByIdAndDelete(id);
    return res.json({success: true, message:'Category Deleted'})
  } catch (error) {
    console.log(error)
  }
}

export const UpdateCategory = async (req,res) => {
  const {id} = req.params;
  const {name} = req.body;
  const image = req.file;
  try {
    if (image) {
      const imageNewUrl = await cloudinary.uploader.upload(image.path, {resource_type :'image', folder:'categories'});
    }
    const updated = await Category.findByIdAndUpdate(id, {name, imageUrl: imageNewUrl.secure_url}, {new: true})
  } catch (error) {
    
  }
}
