//דוגמא
db.employees.aggregate([
  { /* Stage 1 */ },
  { /* Stage 2 */ },
  { /* Stage 3 */ }
]);
// סינון עובדים שמשכורתם לפחות 16000
db.employees.aggregate([
  {
    $match: {
      salary: { $gte: 16000 }
    }
  }
]);
// סינון עובדים, בחירת שדות ומיון לפי משכורת
db.employees.aggregate([
  {
    $match: {
      salary: { $gte: 16000 }
    }
  },
  {
    $project: {
      name: 1,
      salary: 1,
      _id: 0
    }
  },
  {
    $sort: {
      salary: -1
    }
  }
]);
//תרגול
db.employees.aggregate([
  { $match: { departmentId: 1 } }
]);
db.employees.aggregate([
  {
    $match: {
      salary: { $gt: 15000 }
    }
  },
  {
    $project: {
      name: 1,
      role: 1,
      _id: 0
    }
  }
]);
db.employees.aggregate([
  { $sort: { salary: -1 } },
  { $limit: 2 }
]);

db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      employeeCount: { $sum: 1 }
    }
  }
]);

// חישוב המשכורת הממוצעת של כלל העובדים
db.employees.aggregate([
  {
    $group: {
      _id: null,
      averageSalary: { $avg: "$salary" }
    }
  }
]);
//הצג את המשכורת הממוצעת בכל מחלקה
db.employees.aggregate([
  {
    $group: {
        _id: "$department",
        averageSalary: { $avg: "$salary" }
    }
  }
]);
//הצג את מספר העובדים, המשכורת הגבוהה ביותר וסך המשכורות בכל מחלקה.
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      employeeCount: { $sum: 1 },
      highestSalary: { $max: "$salary" },
      totalSalary: { $sum: "$salary" }
    }
  }
]);
//הצג את מספר העובדים הכולל ואת המשכורת הממוצעת של כלל העובדים, ללא חלוקה למחלקות
db.employees.aggregate([
  {
    $group: {
        _id: null,
        employeeCount: { $sum: 1 },
        averageSalary: { $avg: "$salary" }
    }
  }
]);
//הצג רק מחלקות שבהן יש לפחות שני עובדים
db.employees.aggregate([
  { 
    $group: {
      _id: "$department",
      employeeCount: { $sum: 1 }
    }
  },
  { 
    $match: {
      employeeCount: { $gte: 2 }
    }
  }
]); 

// חיבור העובדים לפרטי המחלקות שאליהן הם משויכים
db.employees.aggregate([
  {
    $lookup: {
      from: "departments",
      localField: "departmentId",
      foreignField: "_id",
      as: "departmentDetails"
    }
  }
]);
//הצג את כל המחלקות, כאשר בכל מחלקה יופיע מערך בשם departmentEmployees המכיל את העובדים המשויכים אליה
db.departments.aggregate([
  {
    $lookup: {
        from: "employees",
        localField: "_id",
        foreignField: "departmentId",
        as: "departmentEmployees"
    }
  }
]);

// פירוק מערך המיומנויות למסמכים נפרדים
db.employees.aggregate([
  { $unwind: "$skills" }
]);
// חיבור העובדים למחלקות ופירוק מערך פרטי המחלקה
db.employees.aggregate([
  {
    $lookup: {
      from: "departments",
      localField: "departmentId",
      foreignField: "_id",
      as: "departmentDetails"
    }
  },
  {
    $unwind: "$departmentDetails"
  }
]);
// {
//   $unwind: {
//     path: "$departmentDetails",
//     preserveNullAndEmptyArrays: true
//   }
// }

//הצג את שם כל עובד ואת מיומנויותיו, כך שכל מיומנות תופיע במסמך נפרד. אל תציג את _id.
db.employees.aggregate([
  { $unwind: "$skills" },
  {
    $project: {
      name: 1,
      skills: 1,
      _id: 0
    }
  }
]);
//הצג כל מיומנות ואת מספר העובדים המכירים אותה.
db.employees.aggregate([
    { $unwind: "$skills" },
    {
        $group: {
            _id: "$skills",
            employeeCount: { $sum: 1 }
        }
    }
]);
//הצג את שם העובד, משכורתו, שם המחלקה ומיקום המחלקה
db.employees.aggregate([
  {
    $lookup: {
        from: "departments",
        localField: "departmentId",
        foreignField: "_id",
        as: "departmentDetails"
    }
  },
  { $unwind: "$departmentDetails" },
    {
        $project: {
            name: 1,
            salary: 1,
            departmentName: "$departmentDetails.name",
            departmentLocation: "$departmentDetails.location",
            _id: 0
        }
    }
]);