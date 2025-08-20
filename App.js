const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017"; // local MongoDB
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db("schoolDB");
    const students = db.collection("students");

    // 1. Insert students
    await students.insertMany([
      { name: "Arun", rollNo: 1, department: "IT", marks: 85 },
      { name: "Divya", rollNo: 2, department: "CSE", marks: 90 },
      { name: "Kumar", rollNo: 3, department: "IT", marks: 78 },
      { name: "Meena", rollNo: 4, department: "ECE", marks: 88 },
    ]);
    console.log("📌 Students inserted!");

    // 2. Read all students
    const all = await students.find().toArray();
    console.log("👩‍🎓 All Students:", all);

    // 3. Update (e.g. Arun's marks)
    await students.updateOne({ rollNo: 1 }, { $set: { marks: 95 } });
    console.log("✏️ Arun's marks updated!");

    // 4. Delete (e.g. rollNo = 3)
    await students.deleteOne({ rollNo: 3 });
    console.log("🗑️ Student with rollNo 3 deleted!");

    // 5. Aggregation - Average marks per department
    const avgMarks = await students.aggregate([
      { $group: { _id: "$department", avgMarks: { $avg: "$marks" } } }
    ]).toArray();
    console.log("📊 Average Marks by Department:", avgMarks);

  } finally {
    await client.close();
  }
}

run().catch(console.dir);
