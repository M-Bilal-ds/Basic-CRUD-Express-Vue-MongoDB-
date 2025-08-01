
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://bilal:Hmnvai66!@firstcluster.opw5k27.mongodb.net/?retryWrites=true&w=majority&appName=firstCluster";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    const mongoCLient = await client.connect();
     await  listDatabases(mongoCLient);
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    await client.close();
  }
}
run().catch(console.dir);
async function listDatabases(client){
    databasesList = await client.db().admin().listDatabases();
 
    console.log("Databases:");
    databasesList.databases.forEach(db => console.log(` - ${db.name}`));
};