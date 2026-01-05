const mongoose = require('mongoose');

const propertyDetailsSchema = new mongoose.Schema({
  title: String,
  propertyId: String,
  listedDate: Date,
  type: String,
  // rent: String,
  rentValue: Number,
  bhk: String,
  furnishedType: String,
  // squareFt: String,
  sqFt: Number,
  address: String,
  area: String,
  city: String,
  status: String,
  // amenities: String, // Stored as comma-separated in DB
  bathrooms: String,
  description: String,
  userType: String,
  unitType: String,
  propertyCurrentStatus: String,
  description1: String,
  key: String,
  name: String,
  number: String,
  verifyStatus: String,
  isDeleted: Number,
  isSaved: Number,
  isVerified: Number,
  remark: String,
  tenant: String,
  occupencyType: String,
  age: String,
  floors: String,
  images: [String],
  createdOn: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('propertydetails', propertyDetailsSchema);
