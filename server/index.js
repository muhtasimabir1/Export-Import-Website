import express from 'express';
import cors from 'cors';
import { MongoClient, ServerApiVersion, ObjectId } from 'mongodb';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
const clientOptions = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
  connectTimeoutMS: 10000,
  socketTimeoutMS: 45000,
};

if (uri.startsWith('mongodb+srv://')) {
  clientOptions.retryWrites = true;
  clientOptions.w = 'majority';
  clientOptions.tls = true;
  clientOptions.authSource = 'admin';
} else if (uri.includes('ssl=true')) {
  clientOptions.tls = true;
}

const client = new MongoClient(uri, clientOptions);

let db;
let productsCollection;
let importsCollection;

async function connectDB() {
  try {
    console.log("Attempting to connect to MongoDB...");
    console.log("Connection string format:", uri.substring(0, 20) + "...");
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    db = client.db('importExportHub');
    productsCollection = db.collection('products');
    importsCollection = db.collection('imports');
    console.log("✅ Successfully connected to MongoDB!");
  } catch (error) {
    console.error("❌ MongoDB connection failed");
    console.error("Error:", error.message);
    console.error("\nTroubleshooting steps:");
    console.error("1. Go to MongoDB Atlas Console");
    console.error("2. Navigate to Network Access");
    console.error("3. Add IP address: 0.0.0.0/0 (or your specific IP)");
    console.error("4. Verify MONGODB_URI has correct password (check for special characters)");
    console.error("5. Ensure database user has read/write permissions");
    console.error("\nError code:", error.code);
    console.error("Connection string (first 50 chars):", uri.substring(0, 50));
  }
}

connectDB();

const checkDBConnection = (req, res, next) => {
  if (!productsCollection || !importsCollection) {
    return res.status(503).json({ error: 'Database not ready' });
  }
  next();
};

app.use('/api', checkDBConnection);

app.get('/api/products', async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      query.productName = { $regex: search, $options: 'i' };
    }
    const products = await productsCollection.find(query).toArray();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products/latest', async (req, res) => {
  try {
    const products = await productsCollection
      .find()
      .sort({ createdAt: -1 })
      .limit(6)
      .toArray();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await productsCollection.findOne({ 
      _id: new ObjectId(req.params.id) 
    });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const result = await productsCollection.insertOne(product);
    res.json({ insertedId: result.insertedId, ...product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { _id, ...updateData } = req.body;
    updateData.updatedAt = new Date();
    const result = await productsCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updateData }
    );
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const result = await productsCollection.deleteOne({ 
      _id: new ObjectId(req.params.id) 
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products/user/:email', async (req, res) => {
  try {
    const products = await productsCollection
      .find({ userEmail: req.params.email })
      .toArray();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/imports', async (req, res) => {
  try {
    const { productId, importedQuantity } = req.body;
    
    const product = await productsCollection.findOne({ 
      _id: new ObjectId(productId) 
    });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    if (product.availableQuantity < importedQuantity) {
      return res.status(400).json({ 
        error: `Insufficient stock. Only ${product.availableQuantity} units available` 
      });
    }
    
    const importData = {
      ...req.body,
      createdAt: new Date()
    };
    
    await productsCollection.updateOne(
      { _id: new ObjectId(productId) },
      { $inc: { availableQuantity: -importedQuantity } }
    );
    
    const result = await importsCollection.insertOne(importData);
    res.json({ insertedId: result.insertedId, ...importData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/imports/:email', async (req, res) => {
  try {
    const imports = await importsCollection
      .find({ userEmail: req.params.email })
      .toArray();
    res.json(imports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/imports/:id', async (req, res) => {
  try {
    const result = await importsCollection.deleteOne({ 
      _id: new ObjectId(req.params.id) 
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

app.use((req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(distPath, 'index.html'));
  } else {
    res.status(404).json({ error: 'API endpoint not found' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
