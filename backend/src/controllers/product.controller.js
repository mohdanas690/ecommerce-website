const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// @desc  Get all products (paginated, search, filter, sort)
// @route GET /api/v1/products
exports.getProducts = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 12,
    search,
    category,
    minPrice,
    maxPrice,
    sort = '-createdAt',
  } = req.query;

  const filter = { isActive: true };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (search) filter.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);

  const [products, total] = await Promise.all([
    Product.find(filter)
      .sort(sort.split(',').join(' '))
      .skip(skip)
      .limit(Number(limit)),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: products,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / Number(limit)),
    },
  });
});

// @desc  Get single product
// @route GET /api/v1/products/:id
exports.getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product || !product.isActive) throw new ApiError(404, 'Product not found');
  res.json({ success: true, data: product });
});

// @desc  Create product (admin only)
// @route POST /api/v1/products
exports.createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json({ success: true, message: 'Product created', data: product });
});

// @desc  Update product (admin only)
// @route PUT /api/v1/products/:id
exports.updateProduct = asyncHandler(async (req, res) => {
  const allowed = ['name', 'description', 'price', 'oldPrice', 'category', 'emoji', 'color', 'stock', 'isActive'];
  const updates = {};
  allowed.forEach((k) => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });

  const product = await Product.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!product) throw new ApiError(404, 'Product not found');
  res.json({ success: true, message: 'Product updated', data: product });
});

// @desc  Delete product (admin only)
// @route DELETE /api/v1/products/:id
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  // Soft-delete
  product.isActive = false;
  await product.save();
  res.json({ success: true, message: 'Product removed' });
});

// @desc  Get dashboard stats (admin only)
// @route GET /api/v1/products/stats
exports.getStats = asyncHandler(async (req, res) => {
  const byCategory = await Product.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: '$category', count: { $sum: 1 }, avgPrice: { $avg: '$price' } } },
  ]);

  const totalProducts = await Product.countDocuments({ isActive: true });
  const lowStock = await Product.countDocuments({ isActive: true, stock: { $lt: 5 } });

  res.json({ success: true, data: { totalProducts, lowStock, byCategory } });
});
