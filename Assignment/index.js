// Name:Ahmed Abduqadir Abdullahi
//ID:C1220572

const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');

async function run() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('Uni');
        const NewStudents = db.collection('NSTD');

        const insertOneResult = await NewStudents.insertOne({
            name: "Ali",
            age: 25,
            department: "Networking"
        });
        console.log('Inserted one document with _id:', insertOneResult.insertedId);

        const insertManyResult = await NewStudents.insertMany([
            { name: "Xaawo Abdi", age: 28, department: "ENG" },
            { name: "Mohamed Dahir", age: 24, department: "ICT" },
            { name: "Ahmed", age: 30, department: "BA" }
        ]);
        console.log('Inserted many documents:', insertManyResult.insertedCount);

        const allStudents = await NewStudents.find({}).toArray();
        console.log('\nAll Students:', allStudents);

        const oneStudent = await NewStudents.findOne({ name: "farax" });
        console.log('\nFind One:', oneStudent);

        const manyStudents = await NewStudents.find({ department: "Software" }).toArray();
        console.log('\nFind Many:', manyStudents);

        const updateOneResult = await NewStudents.updateOne(
            { name: "tasliim" },
            { $set: { age: 21 } }
        );
        console.log('\nUpdated One:', updateOneResult.modifiedCount);

        const updateManyResult = await NewStudents.updateMany(
            { department: "Networking" },
            { $set: { department: "Network Engineering" } }
        );
        console.log('Updated Many:', updateManyResult.modifiedCount);

        const deleteOneResult = await NewStudents.deleteOne({ name: "saki" });
        console.log('\nDeleted One:', deleteOneResult.deletedCount);

        const deleteManyResult = await NewStudents.deleteMany({ age: { $gt: 22 } });
        console.log('Deleted Many:', deleteManyResult.deletedCount);

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.close();
        console.log('\nConnection Closed');
    }
}

run();