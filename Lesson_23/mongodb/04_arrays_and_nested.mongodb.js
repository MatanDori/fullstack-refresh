// הוספת פרטי קשר לעובד
db.employees.updateOne(
  { name: "Daniel Cohen" },
  {
    $set: {
      contact: {
        email: "daniel@example.com",
        city: "Tel Aviv"
      }
    }
  }
);
//הצג את העובדים המכירים SQL
db.employees.find({ skills: "SQL" });
//הצג עובדים המכירים React וNode.js
db.employees.find({ skills: { $all: ["React", "Node.js"] } });
//עובדים עם 4 מיומנויות בדיוק
db.employees.find({ skills: { $size: 4 } });
//עובדים המכירים מימונות אחת לפחות מבין excel או docker
db.employees.find({ skills: { $in: ["Excel", "Docker"] } });
//עדכון עיר מגורים של דניאל לירושלים מבלי לשנות כתובת מייל
db.employees.updateOne(
  { name: "Daniel Cohen" },
  { $set: { "contact.city": "Jerusalem" } }
);
// בדיקת פרטי הקשר לאחר עדכון עיר המגורים
db.employees.findOne(
  { name: "Daniel Cohen" },
  { name: 1, contact: 1, _id: 0 }
);